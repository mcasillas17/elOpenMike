import type { CSSProperties, ReactNode } from "react";
import { Halftone } from "./Halftone";
import type { Tint } from "@/lib/projectVisuals";

type Props = {
  tint?: Tint;
  className?: string;
  children: ReactNode;
};

const TINT_STYLE: Record<Tint, CSSProperties> = {
  cover: { backgroundImage: "var(--panel-tint-cover)", backgroundColor: "var(--color-surface)" },
  blue: { backgroundImage: "var(--panel-tint-blue)", backgroundColor: "var(--color-surface)" },
  red: { backgroundImage: "var(--panel-tint-red)", backgroundColor: "var(--color-surface)" },
  green: { backgroundImage: "var(--panel-tint-green)", backgroundColor: "var(--color-surface)" },
  purple: { backgroundImage: "var(--panel-tint-purple)", backgroundColor: "var(--color-surface)" },
};

const base =
  "comic-panel relative overflow-hidden rounded-[4px] border-[2.5px] border-panel-border bg-surface focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-web";

// Comic-issue panel: illuminated ink-steel frame, visible Brand New Day relief
// shadow, halftone overlay, and high-contrast nocturnal gradient tints.
export function ComicPanel({ tint = "blue", className = "", children }: Props) {
  return (
    <article
      className={`${base} ${className}`.trim()}
      style={{
        ...TINT_STYLE[tint],
        boxShadow: "var(--shadow-panel-lg)",
      }}
    >
      <Halftone />
      {children}
    </article>
  );
}
