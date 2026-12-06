"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useKonami } from "@/lib/useKonami";

export function SpideyMode() {
  const [on, setOn] = useState(false);
  const [toast, setToast] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearToastTimer = useCallback(() => {
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
      toastTimer.current = null;
    }
  }, []);

  const toggle = useCallback(() => {
    setOn((prev) => {
      const next = !prev;
      clearToastTimer();
      if (next) {
        setToast(true);
        toastTimer.current = setTimeout(() => setToast(false), 2500);
      } else {
        setToast(false);
      }
      return next;
    });
  }, [clearToastTimer]);

  const turnOff = useCallback(() => {
    setOn(false);
    setToast(false);
    clearToastTimer();
  }, [clearToastTimer]);

  useKonami(toggle);

  useEffect(() => {
    if (on) {
      document.documentElement.dataset.spidey = "on";
    } else {
      delete document.documentElement.dataset.spidey;
    }
    window.dispatchEvent(new CustomEvent("spidey:state", { detail: on }));
    return () => {
      delete document.documentElement.dataset.spidey;
    };
  }, [on]);

  useEffect(() => {
    function onEvt() {
      toggle();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") turnOff();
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
            onClick={toggle}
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
