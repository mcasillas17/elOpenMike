// @vitest-environment node
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { load } from "js-yaml";
import { describe, expect, it } from "vitest";

type Step = {
  id?: string;
  name?: string;
  uses?: string;
  run?: string;
  if?: string;
  env?: Record<string, string>;
  with?: Record<string, unknown>;
  "continue-on-error"?: boolean;
};

type Job = {
  name: string;
  needs?: string[];
  if?: string;
  env?: Record<string, string>;
  "timeout-minutes": number;
  "continue-on-error"?: boolean;
  steps: Step[];
};

type Workflow = {
  on: Record<string, unknown>;
  permissions: Record<string, string>;
  concurrency: { group: string; "cancel-in-progress": string };
  jobs: Record<string, Job>;
};

const source = readFileSync(".github/workflows/deploy.yml", "utf8");
const workflow = load(source) as Workflow;
const commands = (job: Job) => job.steps.flatMap((step) => step.run ? [step.run] : []);
const PLAYWRIGHT_VERSION_CMD =
  "echo \"version=$(node -p \"require('./node_modules/@playwright/test/package.json').version\")\" >> \"$GITHUB_OUTPUT\"";
const PLAYWRIGHT_CACHE_KEY =
  "playwright-chromium-shell-${{ runner.os }}-${{ runner.arch }}-${{ steps.playwright-version.outputs.version }}";
const ensurePlaywrightStep = (job: Job) =>
  job.steps.find((step) => step.name === "Ensure Playwright Chromium");

describe("pre-merge website workflow", () => {
  it("runs for every PR into main, main push, and merge queue candidate", () => {
    expect(workflow.on).toEqual({
      pull_request: { branches: ["main"] },
      push: { branches: ["main"] },
      merge_group: { types: ["checks_requested"] },
    });
  });

  it("cancels superseded PR checks without cancelling or overlapping main deployments", () => {
    expect(workflow.concurrency).toEqual({
      group: "${{ github.event_name == 'push' && 'deploy-main' || format('website-{0}-{1}', github.event_name, github.event.pull_request.number || github.ref) }}",
      "cancel-in-progress": "${{ github.event_name == 'pull_request' }}",
    });
  });

  it("uses read-only permissions, no persisted checkout token, and no PR secrets", () => {
    expect(workflow.permissions).toEqual({ contents: "read" });
    for (const [id, job] of Object.entries(workflow.jobs)) {
      expect(job["timeout-minutes"]).toBeGreaterThan(0);
      expect(job["timeout-minutes"]).toBeLessThanOrEqual(20);
      expect(job["continue-on-error"]).toBeUndefined();
      for (const step of job.steps) {
        expect(step["continue-on-error"]).toBeUndefined();
        if (step.uses?.startsWith("actions/checkout@")) {
          expect(step.with?.["persist-credentials"]).toBe(false);
          expect(step.with?.ref).toBeUndefined();
        }
      }
      if (id !== "deploy") {
        expect(JSON.stringify(job)).not.toMatch(/secrets\.|sync:notion|flyctl|download-artifact/);
        expect(job.if).toBe(id === "website_checks" ? "${{ always() }}" : undefined);
      }
    }
    expect(source).not.toContain("pull_request_target");
  });

  it("runs all standard checks and browsers against one production build", () => {
    const job = workflow.jobs.production;
    expect(job).toBeDefined();
    expect(job.env?.ARTICLE_PREVIEW).toBe("0");
    const ensure = ensurePlaywrightStep(job);
    expect(ensure?.run).toBeTruthy();
    expect(commands(job)).toEqual([
      "pnpm install --frozen-lockfile",
      "pnpm lint",
      "pnpm test",
      "pnpm resume:verify",
      "pnpm run build",
      PLAYWRIGHT_VERSION_CMD,
      ensure!.run,
      "pnpm e2e",
    ]);
    expect(job.steps.filter((step) => step.run).every((step) => !step.if)).toBe(true);
  });

  it("builds the opt-in specimen separately and exercises every preview-bearing suite", () => {
    const job = workflow.jobs.rich_articles;
    expect(job).toBeDefined();
    expect(job.needs).toBeUndefined();
    expect(job.env?.ARTICLE_PREVIEW).toBe("1");
    const ensure = ensurePlaywrightStep(job);
    expect(ensure?.run).toBeTruthy();
    expect(commands(job)).toEqual([
      "pnpm install --frozen-lockfile",
      "pnpm run build",
      PLAYWRIGHT_VERSION_CMD,
      ensure!.run,
      "pnpm e2e e2e/rich-articles.spec.ts e2e/visitor-flow.spec.ts",
    ]);
    expect(job.steps.filter((step) => step.run).every((step) => !step.if)).toBe(true);
    expect(JSON.stringify(job)).not.toMatch(/\.next.*upload|flyctl/);
  });

  it("caches Playwright Chromium headless shell keyed by OS, arch, and version", () => {
    for (const id of ["production", "rich_articles"]) {
      const job = workflow.jobs[id];
      const versionStep = job.steps.find((step) => step.id === "playwright-version");
      const cacheStep = job.steps.find((step) => step.id === "playwright-cache");
      const ensure = ensurePlaywrightStep(job);
      expect(versionStep?.run).toBe(PLAYWRIGHT_VERSION_CMD);
      expect(cacheStep?.uses).toBe("actions/cache@v6");
      expect(cacheStep?.with).toEqual({
        path: "~/.cache/ms-playwright",
        key: PLAYWRIGHT_CACHE_KEY,
      });
      expect(ensure?.env).toEqual({
        PLAYWRIGHT_CACHE_HIT: "${{ steps.playwright-cache.outputs.cache-hit }}",
      });
    }
    expect(ensurePlaywrightStep(workflow.jobs.rich_articles)?.run).toBe(
      ensurePlaywrightStep(workflow.jobs.production)?.run,
    );
  });

  it.each([
    {
      name: "cache hit with binary and shared libs skips install and install-deps",
      cacheHit: "true",
      seedBinary: true,
      lddOutput: "libnss3.so => /usr/lib/libnss3.so",
      expectedCalls: [],
    },
    {
      name: "cache miss installs only-shell chromium",
      cacheHit: "",
      seedBinary: false,
      lddOutput: "libnss3.so => /usr/lib/libnss3.so",
      expectedCalls: ["exec playwright install --only-shell chromium"],
    },
    {
      name: "cache hit with empty cache self-heals by installing only-shell chromium",
      cacheHit: "true",
      seedBinary: false,
      lddOutput: "libnss3.so => /usr/lib/libnss3.so",
      expectedCalls: ["exec playwright install --only-shell chromium"],
    },
    {
      name: "missing shared library falls back to playwright install-deps chromium",
      cacheHit: "true",
      seedBinary: true,
      lddOutput: "libgbm.so.1 => not found",
      expectedCalls: ["exec playwright install-deps chromium"],
    },
  ])("Ensure Playwright Chromium script: $name", ({ cacheHit, seedBinary, lddOutput, expectedCalls }) => {
    const script = ensurePlaywrightStep(workflow.jobs.production)?.run;
    expect(script).toBeTruthy();
    const sandbox = mkdtempSync(join(tmpdir(), "pw-cache-step-"));
    try {
      const fakeHome = join(sandbox, "home");
      const fakeBin = join(sandbox, "bin");
      const logFile = join(sandbox, "pnpm.log");
      mkdirSync(fakeHome, { recursive: true });
      mkdirSync(fakeBin, { recursive: true });

      const binaryDir = join(
        fakeHome,
        ".cache/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-linux64",
      );
      const binaryPath = join(binaryDir, "chrome-headless-shell");
      if (seedBinary) {
        mkdirSync(binaryDir, { recursive: true });
        writeFileSync(binaryPath, "");
      }

      const fakePnpm = join(fakeBin, "pnpm");
      writeFileSync(
        fakePnpm,
        `#!/usr/bin/env bash
echo "$*" >> "$LOG_FILE"
if [[ "$*" == *"install --only-shell chromium"* ]]; then
  mkdir -p "${binaryDir}"
  touch "${binaryPath}"
fi
`,
      );
      chmodSync(fakePnpm, 0o755);

      const fakeLdd = join(fakeBin, "ldd");
      writeFileSync(fakeLdd, `#!/usr/bin/env bash\nprintf '%s\\n' "$LDD_OUTPUT"\n`);
      chmodSync(fakeLdd, 0o755);

      const result = spawnSync("bash", ["--noprofile", "--norc", "-e", "-c", script!], {
        env: {
          ...process.env,
          HOME: fakeHome,
          PATH: `${fakeBin}:${process.env.PATH ?? ""}`,
          PLAYWRIGHT_CACHE_HIT: cacheHit,
          LOG_FILE: logFile,
          LDD_OUTPUT: lddOutput,
        },
        encoding: "utf8",
      });

      expect(result.error).toBeUndefined();
      expect(result.status).toBe(0);
      const calls = readFileSync(logFile, { encoding: "utf8", flag: "a+" })
        .split("\n")
        .filter(Boolean);
      expect(calls).toEqual(expectedCalls);
    } finally {
      rmSync(sandbox, { recursive: true, force: true });
    }
  });

  it("preserves browser failure reports in separate short-lived artifacts", () => {
    for (const id of ["production", "rich_articles"]) {
      const job = workflow.jobs[id];
      expect(job).toBeDefined();
      const upload = job.steps.find((step) => step.uses?.startsWith("actions/upload-artifact@"));
      expect(upload?.if).toBe("${{ failure() }}");
      expect(upload?.with).toMatchObject({
        name: `playwright-${id}`,
        path: "playwright-report/\ntest-results/\n",
        "retention-days": 7,
        "if-no-files-found": "warn",
      });
    }
  });

  it("always schedules one stable gate depending on every verification job", () => {
    const gate = workflow.jobs.website_checks;
    expect(gate).toBeDefined();
    expect(gate.name).toBe("Website checks");
    expect(gate.if).toBe("${{ always() }}");
    expect(gate.needs?.toSorted()).toEqual(
      Object.keys(workflow.jobs).filter((id) => !["deploy", "website_checks"].includes(id)).sort(),
    );
    expect(gate.steps).toHaveLength(1);
    expect(gate.steps[0].env).toEqual({
      PRODUCTION_RESULT: "${{ needs.production.result }}",
      RICH_ARTICLES_RESULT: "${{ needs.rich_articles.result }}",
    });
  });

  const results = ["success", "failure", "cancelled", "skipped", ""];
  it.each(results.flatMap((production) => results.map((richArticles) => [production, richArticles])))(
    "gate rejects anything but success: production=%s, rich_articles=%s",
    (production, richArticles) => {
      const gate = workflow.jobs.website_checks;
      expect(gate).toBeDefined();
      const script = gate.steps[0].run;
      expect(script).toBeTruthy();
      const result = spawnSync("bash", ["--noprofile", "--norc", "-e", "-c", script!], {
        env: { ...process.env, PRODUCTION_RESULT: production, RICH_ARTICLES_RESULT: richArticles },
        encoding: "utf8",
      });
      expect(result.error).toBeUndefined();
      expect(result.status).toBe(production === "success" && richArticles === "success" ? 0 : 1);
    },
  );

  it("only deploys main push code after the gate, never the preview artifact", () => {
    const deploy = workflow.jobs.deploy;
    expect(deploy.needs).toEqual(["website_checks"]);
    expect(deploy.if).toBe("${{ github.event_name == 'push' && github.ref == 'refs/heads/main' }}");
    expect(deploy.env?.ARTICLE_PREVIEW).toBe("0");
    expect(commands(deploy)).toEqual(["flyctl deploy --remote-only"]);
    expect(JSON.stringify(deploy)).not.toContain("download-artifact");
  });
});

describe("Notion content sync workflow", () => {
  const syncWorkflow = load(readFileSync(".github/workflows/sync-content.yml", "utf8")) as {
    on: { schedule: Array<{ cron: string }>; workflow_dispatch?: unknown };
    permissions: Record<string, string>;
    jobs: { sync: Job };
  };

  it("runs twice daily with manual workflow_dispatch and bounded timeout", () => {
    expect(syncWorkflow.on.schedule).toEqual([{ cron: "17 6,18 * * *" }]);
    expect("workflow_dispatch" in syncWorkflow.on).toBe(true);
    expect(syncWorkflow.permissions).toEqual({ contents: "read" });
    expect(syncWorkflow.jobs.sync["timeout-minutes"]).toBe(10);
  });

  it("uses CONTENT_SYNC_TOKEN so synced commits still trigger deploy.yml", () => {
    const checkout = syncWorkflow.jobs.sync.steps.find((step) =>
      step.uses?.startsWith("actions/checkout@"),
    );
    expect(checkout?.with?.token).toBe("${{ secrets.CONTENT_SYNC_TOKEN }}");
  });
});

describe("Dependabot configuration", () => {
  type DependabotUpdate = {
    "package-ecosystem": string;
    directory: string;
    schedule: { interval: string };
    cooldown?: { "default-days": number };
    "open-pull-requests-limit"?: number;
    groups?: Record<string, { "applies-to"?: string; patterns: string[]; "update-types"?: string[] }>;
  };

  const dependabot = load(readFileSync(".github/dependabot.yml", "utf8")) as {
    version: number;
    updates: DependabotUpdate[];
  };

  it("groups routine monthly updates with a 7-day cooldown across all ecosystems", () => {
    expect(dependabot.version).toBe(2);
    expect(dependabot.updates.map((u) => u["package-ecosystem"])).toEqual([
      "npm",
      "docker",
      "github-actions",
    ]);
    for (const update of dependabot.updates) {
      expect(update.schedule.interval).toBe("monthly");
      expect(update.cooldown).toEqual({ "default-days": 7 });
      expect(update["open-pull-requests-limit"]).toBeGreaterThan(0);
      expect(update["open-pull-requests-limit"]).toBeLessThanOrEqual(3);
      expect(Object.keys(update.groups ?? {}).length).toBeGreaterThan(0);
    }
    const npm = dependabot.updates.find((u) => u["package-ecosystem"] === "npm");
    expect(npm?.groups?.["npm-security"]).toEqual({
      "applies-to": "security-updates",
      patterns: ["*"],
    });
  });
});
