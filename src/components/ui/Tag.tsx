import type { ReactNode } from "react";

// Compact architectural tag label for interactive topic links.
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-[4px] border border-edge bg-surface/60 px-2.5 py-0.5 text-xs font-medium text-muted transition-colors hover:border-web-strong hover:text-ink">
      {children}
    </span>
  );
}
