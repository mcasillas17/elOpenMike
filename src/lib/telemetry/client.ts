"use client";

import { normalizeRoute, type TelemetryActionPayload } from "./events";

const ENDPOINT = "/api/telemetry";

// Non-blocking first-party event beacon. Honors Do-Not-Track, never throws,
// and uses sendBeacon so outbound links and PDF downloads do not drop events.
export function track(payload: TelemetryActionPayload): void {
  if (typeof window === "undefined" || typeof navigator === "undefined") return;
  if (navigator.doNotTrack === "1") return;

  const body = JSON.stringify({
    ...payload,
    route: normalizeRoute(window.location.pathname),
  });

  try {
    if (typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon(ENDPOINT, blob)) return;
    }
    if (typeof fetch === "function") {
      void fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
        keepalive: true,
        credentials: "same-origin",
      }).catch(() => {});
    }
  } catch {
    // Telemetry must never interrupt user actions.
  }
}
