"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useKonami } from "@/lib/useKonami";
import { track } from "@/lib/telemetry/client";
import type { THEME_TRIGGERS } from "@/lib/telemetry/events";

type Trigger = (typeof THEME_TRIGGERS)[number];

const STORAGE_KEY = "elopenmike:theme";

function readSpideyOn(): boolean {
  return (
    typeof document !== "undefined" &&
    document.documentElement.dataset.spidey === "on"
  );
}

function subscribeSpidey(callback: () => void): () => void {
  window.addEventListener("spidey:state", callback);
  return () => window.removeEventListener("spidey:state", callback);
}

function setSpideyTheme(next: boolean) {
  if (next) {
    document.documentElement.dataset.spidey = "on";
  } else {
    delete document.documentElement.dataset.spidey;
  }
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      next ? "spider-verse" : "brand-new-day",
    );
  } catch {
    // Ignore storage restrictions in private browsing.
  }
  window.dispatchEvent(new CustomEvent("spidey:state", { detail: next }));
}

export function SpideyMode() {
  const on = useSyncExternalStore(subscribeSpidey, readSpideyOn, () => false);
  const [toast, setToast] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearToastTimer = useCallback(() => {
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
      toastTimer.current = null;
    }
  }, []);

  const toggle = useCallback(
    (trigger: Trigger = "footer") => {
      const next = !readSpideyOn();
      setSpideyTheme(next);
      track({
        action: "theme_toggle",
        theme: next ? "spider-verse" : "brand-new-day",
        trigger,
      });
      clearToastTimer();
      if (next) {
        setToast(true);
        toastTimer.current = setTimeout(() => setToast(false), 2500);
      } else {
        setToast(false);
      }
    },
    [clearToastTimer],
  );

  const turnOff = useCallback(
    (trigger: Trigger = "escape") => {
      if (!readSpideyOn()) return;
      setSpideyTheme(false);
      track({ action: "theme_toggle", theme: "brand-new-day", trigger });
      setToast(false);
      clearToastTimer();
    },
    [clearToastTimer],
  );

  const handleKonami = useCallback(() => toggle("konami"), [toggle]);
  useKonami(handleKonami);

  useEffect(() => {
    function onEvt(e: Event) {
      const detail = (e as CustomEvent<{ trigger?: Trigger } | undefined>)
        .detail;
      toggle(detail?.trigger ?? "footer");
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") turnOff("escape");
    }
    window.addEventListener("spidey:toggle", onEvt);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("spidey:toggle", onEvt);
      window.removeEventListener("keydown", onKey);
    };
  }, [toggle, turnOff]);

  useEffect(() => () => clearToastTimer(), [clearToastTimer]);

  return (
    <>
      <div aria-live="polite" className="sr-only">
        {on ? "Web-slinger mode on" : "Web-slinger mode off"}
      </div>
      {!toast && (
        <div className="js-only fixed bottom-5 right-5 z-50">
          <button
            type="button"
            aria-label={
              on
                ? "Switch to Brand New Day theme"
                : "Switch to Beyond the Spider-Verse theme"
            }
            aria-pressed={on}
            title={
              on
                ? "Beyond the Spider-Verse active — click for Brand New Day"
                : "Brand New Day active — click for Beyond the Spider-Verse"
            }
            onClick={() => toggle("pill")}
            className={`pressable inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 font-display text-xs font-extrabold tracking-wide text-ink shadow-lg backdrop-blur-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
              on
                ? "border-verse-cyan bg-canvas/90 hover:border-verse-magenta focus-visible:outline-verse-cyan"
                : "border-panel-border bg-surface/95 hover:border-spidey focus-visible:outline-web"
            }`}
            style={{ boxShadow: "var(--shadow-panel-sm)" }}
          >
            <span
              aria-hidden="true"
              className={`size-2 rounded-full ${
                on ? "bg-verse-magenta" : "bg-spidey"
              }`}
            />
            <span>{on ? "Beyond the Spider-Verse" : "Brand New Day"}</span>
            {on && <span className="text-muted">· Esc</span>}
          </button>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
          <span
            className="verse-chroma inline-flex items-center gap-2 rounded-[4px] border-2 border-panel-border bg-amber-surface px-5 py-2.5 font-display text-sm font-extrabold tracking-widest text-spidey-strong backdrop-blur-md"
            style={{ boxShadow: "var(--shadow-panel-crimson)" }}
          >
            THWIP!
          </span>
        </div>
      )}
    </>
  );
}
