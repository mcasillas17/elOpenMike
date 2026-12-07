import { after } from "next/server";
import {
  MAX_TELEMETRY_BYTES,
  validateTelemetryEvent,
} from "@/lib/telemetry/events";
import {
  allowTelemetryRequest,
  formatTelemetryRecord,
  pushToLoki,
  writeTelemetryStdout,
} from "@/lib/telemetry/server";

const NO_STORE_HEADERS = {
  "cache-control": "no-store",
} as const;

function isAllowedOrigin(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && !["same-origin", "same-site", "none"].includes(fetchSite)) {
    return false;
  }

  const origin = request.headers.get("origin");
  if (!origin) return true;

  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request): Promise<Response> {
  if (!isAllowedOrigin(request)) {
    return new Response(null, { status: 403, headers: NO_STORE_HEADERS });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_TELEMETRY_BYTES) {
    return new Response(null, { status: 413, headers: NO_STORE_HEADERS });
  }

  if (!allowTelemetryRequest()) {
    return new Response(null, { status: 429, headers: NO_STORE_HEADERS });
  }

  let text: string;
  try {
    text = await request.text();
  } catch {
    return new Response(null, { status: 400, headers: NO_STORE_HEADERS });
  }

  if (Buffer.byteLength(text, "utf8") > MAX_TELEMETRY_BYTES) {
    return new Response(null, { status: 413, headers: NO_STORE_HEADERS });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400, headers: NO_STORE_HEADERS });
  }

  const event = validateTelemetryEvent(parsed);
  if (!event) {
    return new Response(null, { status: 400, headers: NO_STORE_HEADERS });
  }

  const record = formatTelemetryRecord(event);
  writeTelemetryStdout(record);

  if (process.env.LOKI_PUSH_URL) {
    try {
      after(() => pushToLoki(record));
    } catch {
      // Outside a Next.js request lifecycle (e.g. unit tests), fire-and-forget.
      void pushToLoki(record);
    }
  }

  return new Response(null, { status: 204, headers: NO_STORE_HEADERS });
}
