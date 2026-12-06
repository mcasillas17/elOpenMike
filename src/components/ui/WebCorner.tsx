type Corner = "top-right" | "top-left" | "bottom-left" | "bottom-right";

const CORNER_TRANSFORM: Record<Corner, string> = {
  "top-right": "",
  "top-left": "-scale-x-100",
  "bottom-right": "-scale-y-100",
  "bottom-left": "-scale-x-100 -scale-y-100",
};

// Geometric radial spider-web corner watermark. Decorative only.
export function WebCorner({
  className = "",
  corner = "top-right",
}: {
  className?: string;
  corner?: Corner;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      className={`web-corner pointer-events-none absolute h-44 w-44 sm:h-56 sm:w-56 ${CORNER_TRANSFORM[corner]} ${className}`.trim()}
    >
      {/* Radial silk spokes radiating from top-right (200, 0) */}
      <g stroke="currentColor" strokeWidth="1" opacity="0.55">
        <line x1="200" y1="0" x2="200" y2="195" />
        <line x1="200" y1="0" x2="146" y2="188" />
        <line x1="200" y1="0" x2="96" y2="168" />
        <line x1="200" y1="0" x2="54" y2="136" />
        <line x1="200" y1="0" x2="22" y2="96" />
        <line x1="200" y1="0" x2="6" y2="48" />
        <line x1="200" y1="0" x2="0" y2="0" />
      </g>
      {/* Concentric catenary silk rings */}
      <g stroke="#60a5fa" strokeWidth="1" opacity="0.45">
        <path d="M200 42 Q188 46 186 42 Q176 44 173 37 Q165 36 164 28 Q159 22 160 12 Q158 5 158 0" />
        <path d="M200 84 Q176 92 172 82 Q152 84 146 70 Q130 68 128 53 Q118 42 120 24 Q115 11 116 0" />
        <path d="M200 128 Q165 138 158 124 Q129 126 119 105 Q96 100 92 78 Q78 62 81 36 Q73 16 74 0" />
        <path d="M200 172 Q154 184 144 166 Q106 168 92 140 Q62 132 56 104 Q38 82 42 48 Q31 22 32 0" />
      </g>
      {/* Subtle crimson rim accent on the inner web ring */}
      <path
        d="M200 84 Q176 92 172 82 Q152 84 146 70 Q130 68 128 53 Q118 42 120 24 Q115 11 116 0"
        stroke="#ff5c61"
        strokeWidth="1"
        opacity="0.35"
        transform="translate(1.5, 1)"
      />
    </svg>
  );
}
