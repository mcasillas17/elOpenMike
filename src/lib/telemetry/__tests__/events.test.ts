import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  normalizeRoute,
  validateTelemetryEvent,
} from "@/lib/telemetry/events";

describe("telemetry event validation", () => {
  it("normalizes dynamic paths into low-cardinality route templates", () => {
    expect(normalizeRoute("/")).toBe("/");
    expect(normalizeRoute("/projects")).toBe("/projects");
    expect(normalizeRoute("/projects/clasenova")).toBe("/projects/[slug]");
    expect(normalizeRoute("/blog/grounding-agents-with-mcp?ref=x#top")).toBe(
      "/blog/[slug]",
    );
    expect(normalizeRoute("/blog/tag/distributed-systems/")).toBe(
      "/blog/tag/[slug]",
    );
    expect(normalizeRoute("/comedy")).toBe("/comedy");
    expect(normalizeRoute("/unknown/nested/path")).toBe("/other");
  });

  it("accepts valid allowlisted events and normalizes route + slugs", () => {
    expect(
      validateTelemetryEvent({
        action: "resume_download",
        placement: "hero",
        route: "/",
      }),
    ).toEqual({
      action: "resume_download",
      placement: "hero",
      route: "/",
    });

    expect(
      validateTelemetryEvent({
        action: "project_open",
        slug: "ClaseNova",
        surface: "home",
        route: "/projects/clasenova",
      }),
    ).toEqual({
      action: "project_open",
      slug: "clasenova",
      surface: "home",
      route: "/projects/[slug]",
    });

    expect(
      validateTelemetryEvent({
        action: "theme_toggle",
        theme: "spider-verse",
        trigger: "pill",
        route: "/",
      }),
    ).toEqual({
      action: "theme_toggle",
      theme: "spider-verse",
      trigger: "pill",
      route: "/",
    });
  });

  it("rejects unknown actions, unexpected keys, free-text PII, and invalid enums", () => {
    expect(validateTelemetryEvent({ action: "custom_evil" })).toBeNull();
    expect(
      validateTelemetryEvent({
        action: "resume_download",
        placement: "hero",
        email: "person@example.com",
      }),
    ).toBeNull();
    expect(
      validateTelemetryEvent({
        action: "project_open",
        slug: "bad slug with spaces!",
        surface: "home",
      }),
    ).toBeNull();
    expect(
      validateTelemetryEvent({
        action: "theme_toggle",
        theme: "dark-mode",
        trigger: "pill",
      }),
    ).toBeNull();
    expect(validateTelemetryEvent(null)).toBeNull();
    expect(validateTelemetryEvent(["resume_download"])).toBeNull();
  });

  it("ships a valid Grafana dashboard JSON targeting elopenmike_usage in Loki", () => {
    const raw = readFileSync(
      join(process.cwd(), "ops/grafana/dashboards/elopenmike-usage.json"),
      "utf8",
    );
    const dashboard = JSON.parse(raw) as {
      uid: string;
      schemaVersion: number;
      panels: Array<{ targets: Array<{ expr: string }> }>;
    };
    expect(dashboard.uid).toBe("elopenmike-usage");
    expect(dashboard.schemaVersion).toBe(39);
    expect(dashboard.panels.length).toBeGreaterThanOrEqual(8);
    for (const panel of dashboard.panels) {
      expect(panel.targets[0]?.expr).toContain('job="elopenmike"');
      expect(panel.targets[0]?.expr).toContain('event="elopenmike_usage"');
    }
  });
});
