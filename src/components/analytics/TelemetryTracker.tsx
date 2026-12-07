"use client";

import { useEffect } from "react";
import { track } from "@/lib/telemetry/client";
import { validateTelemetryEvent } from "@/lib/telemetry/events";

// Delegated click listener for declarative `data-track-*` attributes on
// Server Components, keeping pages free of extra client wrappers.
export function TelemetryTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const node = target.closest<HTMLElement>("[data-track-action]");
      if (!node) return;

      const raw: Record<string, string> = {};
      for (const [key, value] of Object.entries(node.dataset)) {
        if (!key.startsWith("track") || key === "track" || value === undefined) {
          continue;
        }
        const prop = key.slice(5);
        if (!prop) continue;
        const normalizedKey = prop.charAt(0).toLowerCase() + prop.slice(1);
        raw[normalizedKey] = value;
      }

      const validated = validateTelemetryEvent(raw);
      if (!validated) return;
      const { route: _ignoredRoute, ...payload } = validated;
      void _ignoredRoute;
      track(payload);
    }

    document.addEventListener("click", onClick, { capture: true, passive: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
