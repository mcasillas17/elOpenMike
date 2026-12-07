// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/telemetry/route";
import { resetTelemetryRateLimit } from "@/lib/telemetry/server";

function postRequest(
  body: string,
  headers: Record<string, string> = {},
): Request {
  return new Request("https://elopenmike.com/api/telemetry", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      host: "elopenmike.com",
      origin: "https://elopenmike.com",
      "sec-fetch-site": "same-origin",
      ...headers,
    },
    body,
  });
}

describe("POST /api/telemetry", () => {
  let stdoutSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    resetTelemetryRateLimit();
    delete process.env.ELOPENMIKE_TELEMETRY;
    delete process.env.LOKI_PUSH_URL;
    stdoutSpy = vi
      .spyOn(process.stdout, "write")
      .mockImplementation(() => true);
  });

  afterEach(() => {
    stdoutSpy.mockRestore();
  });

  it("emits a single structured elopenmike_usage JSON line to stdout and returns 204", async () => {
    const res = await POST(
      postRequest(
        JSON.stringify({
          action: "resume_download",
          placement: "hero",
          route: "/",
        }),
      ),
    );

    expect(res.status).toBe(204);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(stdoutSpy).toHaveBeenCalledTimes(1);

    const line = String(stdoutSpy.mock.calls[0]?.[0] ?? "");
    expect(line.endsWith("\n")).toBe(true);
    const parsed = JSON.parse(line);
    expect(parsed).toMatchObject({
      event: "elopenmike_usage",
      service: "web",
      action: "resume_download",
      placement: "hero",
      route: "/",
    });
    expect(typeof parsed.time).toBe("string");
  });

  it("rejects cross-site requests with 403", async () => {
    const res = await POST(
      postRequest(
        JSON.stringify({ action: "resume_download", placement: "hero" }),
        {
          origin: "https://evil.example",
          "sec-fetch-site": "cross-site",
        },
      ),
    );
    expect(res.status).toBe(403);
    expect(stdoutSpy).not.toHaveBeenCalled();
  });

  it("rejects unknown fields and invalid payloads with 400", async () => {
    const res = await POST(
      postRequest(
        JSON.stringify({
          action: "resume_download",
          placement: "hero",
          secret: "do-not-log",
        }),
      ),
    );
    expect(res.status).toBe(400);
    expect(stdoutSpy).not.toHaveBeenCalled();
  });

  it("rejects oversized payloads with 413", async () => {
    const res = await POST(postRequest("x".repeat(3000)));
    expect(res.status).toBe(413);
    expect(stdoutSpy).not.toHaveBeenCalled();
  });
});
