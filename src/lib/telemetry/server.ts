import {
  TELEMETRY_EVENT_NAME,
  type ValidatedTelemetryEvent,
} from "./events";

export type TelemetryLogRecord = ValidatedTelemetryEvent & {
  event: typeof TELEMETRY_EVENT_NAME;
  service: "web";
  time: string;
};

const WINDOW_MS = 60_000;
const MAX_EVENTS_PER_WINDOW = 180;

let windowStart = 0;
let windowCount = 0;

export function allowTelemetryRequest(now = Date.now()): boolean {
  if (now - windowStart >= WINDOW_MS) {
    windowStart = now;
    windowCount = 0;
  }
  if (windowCount >= MAX_EVENTS_PER_WINDOW) return false;
  windowCount += 1;
  return true;
}

export function resetTelemetryRateLimit(): void {
  windowStart = 0;
  windowCount = 0;
}

export function formatTelemetryRecord(
  event: ValidatedTelemetryEvent,
  now = new Date(),
): TelemetryLogRecord {
  return {
    event: TELEMETRY_EVENT_NAME,
    service: "web",
    ...event,
    time: now.toISOString(),
  };
}

// Emits one JSON line to stdout so Fly.io's NATS log stream (`logs.elopenmike.>`)
// can ship it straight into the existing Grafana + Loki + Vector stack.
export function writeTelemetryStdout(record: TelemetryLogRecord): void {
  if (process.env.ELOPENMIKE_TELEMETRY === "0") return;
  process.stdout.write(`${JSON.stringify(record)}\n`);
}

// Optional direct Loki push for Grafana Cloud or standalone Loki instances
// when not using Fly's NATS log shipper. Never throws or blocks responses.
export async function pushToLoki(record: TelemetryLogRecord): Promise<void> {
  const pushUrl = process.env.LOKI_PUSH_URL;
  if (!pushUrl || process.env.ELOPENMIKE_TELEMETRY === "0") return;

  const headers: Record<string, string> = {
    "content-type": "application/json",
  };
  if (process.env.LOKI_BEARER_TOKEN) {
    headers.authorization = `Bearer ${process.env.LOKI_BEARER_TOKEN}`;
  } else if (process.env.LOKI_USER && process.env.LOKI_PASSWORD) {
    const encoded = Buffer.from(
      `${process.env.LOKI_USER}:${process.env.LOKI_PASSWORD}`,
    ).toString("base64");
    headers.authorization = `Basic ${encoded}`;
  }

  const tsNs = `${BigInt(Date.parse(record.time)) * BigInt(1_000_000)}`;
  const body = JSON.stringify({
    streams: [
      {
        stream: {
          job: "elopenmike",
          service: record.service,
          event: record.event,
          action: record.action,
        },
        values: [[tsNs, JSON.stringify(record)]],
      },
    ],
  });

  try {
    await fetch(pushUrl, {
      method: "POST",
      headers,
      body,
      signal: AbortSignal.timeout(2000),
    });
  } catch {
    // Telemetry forwarding must never fail or surface errors.
  }
}
