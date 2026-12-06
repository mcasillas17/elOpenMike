type Props = { opacity?: number };

// Decorative dot-pattern overlay used inside ComicPanel. aria-hidden because
// it carries no information.
export function Halftone({ opacity = 1 }: Props) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          "radial-gradient(var(--halftone-dot) 1.15px, transparent 1.4px)",
        backgroundSize: "7px 7px",
        maskImage:
          "radial-gradient(ellipse 65% 55% at 100% 0%, black 0%, transparent 72%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 65% 55% at 100% 0%, black 0%, transparent 72%)",
        opacity,
      }}
    />
  );
}
