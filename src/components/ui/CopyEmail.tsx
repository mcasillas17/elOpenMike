"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/telemetry/client";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copying" | "copied" | "error">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function copy() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setState("copying");
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
      track({ action: "email_copy", outcome: "copied" });
      timerRef.current = setTimeout(() => setState("idle"), 2500);
    } catch {
      setState("error");
      track({ action: "email_copy", outcome: "error" });
    }
  }

  return (
    <div className="js-only">
      <button
        type="button"
        disabled={state === "copying"}
        aria-busy={state === "copying"}
        onClick={copy}
        className={`pressable inline-flex min-h-11 items-center rounded-[4px] border-2 px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan disabled:cursor-wait disabled:opacity-60 ${
          state === "copied"
            ? "border-web-strong bg-web/15 text-web-strong"
            : "border-panel-border bg-surface text-ink hover:border-web-strong"
        }`}
        style={{ boxShadow: "var(--shadow-panel-sm)" }}
      >
        {state === "copied" ? "Copied" : state === "error" ? "Try copy again" : state === "copying" ? "Copying…" : "Copy email"}
      </button>
      {(state === "copied" || state === "error") && (
        <p role="status" className={state === "error" ? "mt-2 text-sm text-spidey-strong" : "sr-only"}>
          {state === "copied" ? "Email address copied." : "Could not copy. Select the address and copy it manually."}
        </p>
      )}
    </div>
  );
}
