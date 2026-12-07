type Color = "spidey" | "web";

type Props = {
  word: string;
  color?: Color;
  rotate?: number; // degrees
};

const COLOR: Record<Color, string> = {
  spidey: "text-spidey-strong",
  web: "text-web-strong",
};

// Top-right rotated "THWIP!"-style comic SFX stamp elevated above preview media.
export function PowMark({ word, color = "spidey", rotate = 6 }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute right-3 top-3 z-20 rounded-[3px] border-2 border-panel-border bg-amber-surface px-2.5 py-0.5 font-display text-xs font-extrabold tracking-widest ${COLOR[color]}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        boxShadow: "var(--shadow-panel-sm)",
        textShadow: "var(--text-shadow-pow)",
      }}
    >
      {word}
    </span>
  );
}
