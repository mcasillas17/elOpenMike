import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { howIWork } from "@/data/howIWork";

const EVIDENCE_LINK_CLASS =
  "relative z-10 inline-flex min-h-11 items-center gap-1 rounded-[4px] text-sm font-medium text-web-strong underline decoration-web/60 underline-offset-4 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verse-cyan";

function EvidenceLink({ href, label }: { href: string; label: string }) {
  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} opens in a new tab`}
        data-track-action="evidence_click"
        data-track-surface="how_i_work"
        data-track-kind="external"
        className={EVIDENCE_LINK_CLASS}
      >
        {label}
        <span aria-hidden="true"> ↗</span>
      </a>
    );
  }

  if (href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        download
        data-track-action="resume_download"
        data-track-placement="how_i_work"
        className={EVIDENCE_LINK_CLASS}
      >
        {label} <span aria-hidden="true">↓</span>
      </a>
    );
  }

  return (
    <Link
      href={href}
      data-track-action="evidence_click"
      data-track-surface="how_i_work"
      data-track-kind="internal"
      className={EVIDENCE_LINK_CLASS}
    >
      {label} <span aria-hidden="true">→</span>
    </Link>
  );
}

export function HowIWork() {
  return (
    <Section id="how-i-work" title="How I work" className="border-t border-edge/60">
      <div className="grid gap-5 sm:grid-cols-2">
        {howIWork.map((principle, idx) => (
          <div
            key={principle.number}
            className="comic-panel relative flex flex-col overflow-hidden rounded-[4px] border-2 border-panel-border bg-surface/80 p-6 ring-1 ring-inset ring-white/10 transition-colors hover:border-web-strong sm:p-7"
            style={{
              boxShadow:
                idx % 2 === 0
                  ? "var(--shadow-panel-md)"
                  : "var(--shadow-panel-sm)",
            }}
          >
            <span
              aria-hidden="true"
              className="tabular-meta pointer-events-none absolute right-4 top-4 rounded-[3px] border border-panel-border bg-canvas px-2 py-0.5 font-display text-xs font-extrabold tracking-wider text-web-strong"
            >
              {principle.number}
            </span>
            <h3 className="relative z-10 pr-12 font-display text-xl font-extrabold leading-snug tracking-tight text-ink">
              {principle.title}
            </h3>
            <p className="relative z-10 mt-3 max-w-prose text-sm leading-relaxed text-muted sm:text-base">
              {principle.description}
            </p>
            <ul className="relative z-10 mt-auto flex flex-wrap gap-x-5 pt-4">
              {principle.evidence.map((evidence) => (
                <li key={evidence.href}>
                  <EvidenceLink {...evidence} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
