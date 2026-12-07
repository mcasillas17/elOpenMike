"use client";

import { useEffect, useState } from "react";

export function SpideyTrigger() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    function onState(e: Event) {
      const detail = (e as CustomEvent<boolean>).detail;
      setActive(Boolean(detail));
    }
    window.addEventListener("spidey:state", onState);
    return () => window.removeEventListener("spidey:state", onState);
  }, []);

  return (
    <button
      type="button"
      aria-label="Toggle web-slinger mode"
      aria-pressed={active}
      title="Toggle Spidey Sense (or Konami code)"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("spidey:toggle", { detail: { trigger: "footer" } }),
        )
      }
      className={`pressable inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] border px-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan ${
        active
          ? "border-spidey-strong bg-spidey/15 text-spidey-strong"
          : "border-edge bg-surface/60 text-muted hover:border-spidey-strong hover:text-spidey-strong"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Minimalist geometric Spider-Man emblem */}
        <circle cx="12" cy="8.5" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="14" rx="2.8" ry="3.8" fill="currentColor" stroke="none" />
        <path d="M9.5 9.5L5.5 6.5L4 3.5" />
        <path d="M14.5 9.5L18.5 6.5L20 3.5" />
        <path d="M9 12L4.5 11L3 13.5" />
        <path d="M15 12L19.5 11L21 13.5" />
        <path d="M9.2 14.5L5 16L4 19.5" />
        <path d="M14.8 14.5L19 16L20 19.5" />
        <path d="M10 16.8L7.5 19.5L7.5 22" />
        <path d="M14 16.8L16.5 19.5L16.5 22" />
      </svg>
    </button>
  );
}
