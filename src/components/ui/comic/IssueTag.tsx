type Variant = "red" | "blue" | "dark";

type Props = {
  number: string;
  label?: string;
  variant?: Variant;
  rotate?: number; // degrees
};

const VARIANT_BG: Record<Variant, string> = {
  red: "bg-spidey text-white",
  blue: "bg-web text-white",
  dark: "bg-[#0d111a] text-white",
};

// Rotated "№XX" comic issue stamp inset safely inside the panel top-left so
// corners are never clipped by overflow bounds.
export function IssueTag({
  number,
  label,
  variant = "red",
  rotate = -2,
}: Props) {
  return (
    <span
      className={`tabular-meta absolute left-3 top-3 z-20 inline-block rounded-[3px] border-2 border-panel-border px-2.5 py-0.5 font-display text-xs font-extrabold tracking-wider ${VARIANT_BG[variant]}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        boxShadow: "var(--shadow-panel-sm)",
      }}
    >
      №{number}
      {label ? ` · ${label}` : ""}
    </span>
  );
}
