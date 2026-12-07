"use client";

import {
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactElement,
} from "react";
import { track } from "@/lib/telemetry/client";

type CopyState = "idle" | "copied" | "error";

const languageLabels: Record<string, string> = {
  bash: "Bash",
  cpp: "C++",
  csharp: "C#",
  css: "CSS",
  diff: "Diff",
  go: "Go",
  html: "HTML",
  java: "Java",
  javascript: "JavaScript",
  js: "JavaScript",
  json: "JSON",
  jsx: "JSX",
  markdown: "Markdown",
  md: "Markdown",
  plaintext: "Plain text",
  python: "Python",
  rust: "Rust",
  shell: "Shell",
  sh: "Shell",
  text: "Plain text",
  ts: "TypeScript",
  tsx: "TSX",
  typescript: "TypeScript",
  sql: "SQL",
  yaml: "YAML",
};

function languageFrom(children: ComponentProps<"pre">["children"]) {
  if (!isValidElement(children)) return "Code";

  const language = (
    children as ReactElement<{ "data-language"?: string }>
  ).props["data-language"];

  if (!language) return "Code";
  return languageLabels[language.toLowerCase()] ?? language.toUpperCase();
}

export function CodeBlock({ children, className, ...props }: ComponentProps<"pre">) {
  const codeRef = useRef<HTMLPreElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function copyCode() {
    if (timerRef.current) clearTimeout(timerRef.current);
    const lang = languageFrom(children).toLowerCase().replace(/[^a-z0-9_-]+/g, "-") || "code";
    try {
      await navigator.clipboard.writeText(codeRef.current?.textContent ?? "");
      setCopyState("copied");
      track({ action: "code_copy", language: lang, outcome: "copied" });
      timerRef.current = setTimeout(() => setCopyState("idle"), 2500);
    } catch {
      setCopyState("error");
      track({ action: "code_copy", language: lang, outcome: "error" });
    }
  }

  return (
    <div className="code-block-shell relative mb-6 overflow-hidden rounded-[4px] border border-panel-border bg-code-bg">
      <div className="flex min-h-11 items-center justify-between gap-3 border-b border-white/10 bg-[#131926] px-3.5">
        <span className="font-mono text-xs font-medium text-[#9eb0cb]">
          {languageFrom(children)}
        </span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex min-h-11 items-center rounded-[4px] px-2 text-xs font-semibold text-[#cbd5e1] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
        >
          {copyState === "copied"
            ? "Copied"
            : copyState === "error"
              ? "Try copy again"
              : "Copy code"}
        </button>
      </div>
      <pre
        ref={codeRef}
        className={`overflow-x-auto p-4 text-sm leading-relaxed ${className ?? ""}`}
        {...props}
      >
        {children}
      </pre>
      {copyState !== "idle" && (
        <span
          className={
            copyState === "error"
              ? "block border-t border-edge px-3 py-2 text-xs text-spidey-strong"
              : "sr-only"
          }
          role="status"
        >
          {copyState === "copied"
            ? "Code copied"
            : "Copy failed. Select the code and copy it manually."}
        </span>
      )}
    </div>
  );
}
