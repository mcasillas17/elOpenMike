// Bespoke geometric SVG scene layer driven by the active visual world:
// - Brand New Day (default): diagonal NYC skyscraper glass curtain walls,
//   warm golden-hour sunrise arc, and taut high-altitude silk web lines.
// - Beyond the Spider-Verse (html[data-spidey="on"]): concentric electric
//   cyan/magenta dimensional portal rings, radial comic speed-lines, and
//   prismatic vertical skyline streaks.
export function ComicBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* BRAND NEW DAY: Sunlit Manhattan glass mullions + golden sunrise + diagonal web silk */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="backdrop-bnd absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="bnd-sun" x1="100%" y1="0%" x2="25%" y2="85%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.34" />
            <stop offset="38%" stopColor="#FCD34D" stopOpacity="0.16" />
            <stop offset="72%" stopColor="#1557C7" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#F3F6FB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bnd-glass-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1557C7" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#1557C7" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="bnd-glass-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Golden-hour sunrise atmosphere */}
        <rect width="1440" height="720" fill="url(#bnd-sun)" />

        {/* Angled skyscraper curtain-wall glass reflection bands (Brand New Day poster 3) */}
        <polygon points="880,0 1120,0 820,720 580,720" fill="url(#bnd-glass-1)" />
        <polygon points="1160,0 1320,0 1020,720 860,720" fill="url(#bnd-glass-2)" />
        <polygon points="1340,0 1440,0 1440,340 1200,720 1060,720" fill="url(#bnd-glass-1)" />

        {/* Architectural skyscraper diagonal glass mullions */}
        <g stroke="#0D111A" strokeOpacity="0.12" strokeWidth="1.5">
          <line x1="760" y1="0" x2="460" y2="720" />
          <line x1="880" y1="0" x2="580" y2="720" />
          <line x1="1000" y1="0" x2="700" y2="720" />
          <line x1="1120" y1="0" x2="820" y2="720" />
          <line x1="1240" y1="0" x2="940" y2="720" />
          <line x1="1360" y1="0" x2="1060" y2="720" />
          <line x1="690" y1="150" x2="1440" y2="462" />
          <line x1="610" y1="340" x2="1440" y2="685" />
        </g>

        {/* Taut white/cobalt high-altitude silk web lines slicing dynamically */}
        <g strokeLinecap="round">
          <line x1="1440" y1="36" x2="520" y2="420" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.85" />
          <line x1="1440" y1="36" x2="520" y2="420" stroke="#1557C7" strokeWidth="1" strokeOpacity="0.35" />
          <line x1="1440" y1="140" x2="860" y2="720" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.7" />
          <line x1="1240" y1="0" x2="1440" y2="560" stroke="#D91E2A" strokeWidth="1.5" strokeOpacity="0.28" />
        </g>
      </svg>

      {/* BEYOND THE SPIDER-VERSE: Concentric dimensional portal rings, radial speed-lines, prismatic streaks */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="backdrop-verse absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="sv-portal-cyan" cx="80%" cy="28%" r="48%">
            <stop offset="0%" stopColor="#00F5D4" stopOpacity="0.28" />
            <stop offset="45%" stopColor="#00F5D4" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#05060D" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sv-portal-mag" cx="18%" cy="78%" r="45%">
            <stop offset="0%" stopColor="#FF2AEF" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#FF2AEF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#05060D" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="720" fill="url(#sv-portal-cyan)" />
        <rect width="1440" height="720" fill="url(#sv-portal-mag)" />

        {/* Vertical prismatic NYC skyline neon streaks (Beyond the Spider-Verse swing still) */}
        <g opacity="0.26">
          <rect x="1290" y="0" width="6" height="720" fill="#00F5D4" />
          <rect x="1308" y="0" width="14" height="720" fill="#FF2AEF" />
          <rect x="1334" y="0" width="4" height="720" fill="#FACC15" />
          <rect x="1352" y="0" width="18" height="720" fill="#E62429" />
          <rect x="1384" y="0" width="8" height="720" fill="#38BDF8" />
        </g>

        {/* Concentric dimensional portal rings (Prowler Miles portal still) */}
        <g transform="translate(1150, 210)">
          <circle r="92" stroke="#00F5D4" strokeWidth="2.5" strokeDasharray="34 14 10 12" opacity="0.7" />
          <circle r="136" stroke="#FF2AEF" strokeWidth="2" strokeDasharray="52 18 14 14" opacity="0.6" />
          <circle r="184" stroke="#00F5D4" strokeWidth="1.5" strokeDasharray="74 22" opacity="0.4" />
          <circle r="236" stroke="#FF2AEF" strokeWidth="1.25" strokeDasharray="28 24 80 20" opacity="0.32" />
          <circle r="290" stroke="#38BDF8" strokeWidth="1" strokeDasharray="16 26" opacity="0.25" />
        </g>

        {/* Secondary portal ring bottom-left */}
        <g transform="translate(180, 610)">
          <circle r="110" stroke="#FF2AEF" strokeWidth="2" strokeDasharray="40 16" opacity="0.45" />
          <circle r="165" stroke="#00F5D4" strokeWidth="1.5" strokeDasharray="24 20" opacity="0.35" />
        </g>

        {/* Outer radial comic speed-lines (Miguel O'Hara vs Miles clash still) */}
        <g strokeWidth="2" opacity="0.32">
          <line x1="0" y1="40" x2="210" y2="140" stroke="#FF2AEF" />
          <line x1="0" y1="120" x2="170" y2="195" stroke="#00F5D4" />
          <line x1="0" y1="620" x2="240" y2="520" stroke="#E62429" />
          <line x1="0" y1="690" x2="195" y2="590" stroke="#00F5D4" />
          <line x1="1440" y1="80" x2="1220" y2="175" stroke="#FF2AEF" />
          <line x1="1440" y1="540" x2="1200" y2="450" stroke="#00F5D4" />
          <line x1="1440" y1="660" x2="1250" y2="560" stroke="#E62429" />
        </g>
      </svg>
    </div>
  );
}
