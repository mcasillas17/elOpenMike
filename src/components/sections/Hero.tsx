import Image from "next/image";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ComicButton } from "@/components/ui/comic/ComicButton";
import { ComicBackdrop } from "@/components/ui/comic/ComicBackdrop";
import { WebCorner } from "@/components/ui/WebCorner";

const linkedin = site.socials.find((s) => s.label === "LinkedIn")?.href;
const github = site.socials.find((s) => s.label === "GitHub")?.href;

export function Hero() {
  return (
    <section
      id="top"
      className="comic-field relative overflow-hidden border-b-[3px] border-panel-border pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14"
    >
      <ComicBackdrop />
      <WebCorner
        corner="top-right"
        className="right-0 top-0 text-ink opacity-20 sm:opacity-30"
      />
      <Container>
        {/* Top comic-issue cover bar + classic pale-amber narration availability box */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b-2 border-panel-border pb-4 text-sm">
          <p className="font-display font-extrabold tracking-tight text-web-strong">
            {site.role} <span className="text-muted">·</span> {site.company}
          </p>
          <p
            className="inline-flex items-center gap-2 rounded-[3px] border-2 border-panel-border bg-amber-surface px-3 py-1 font-display text-xs font-bold text-ink sm:text-sm"
            style={{ boxShadow: "var(--shadow-panel-sm)" }}
          >
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-spidey"
            />
            {site.availability}
          </p>
        </div>

        {/* Monumental full-width Brand New Day 3D extruded / Spider-Verse chromatic cover title */}
        <h1 className="relative z-10 mt-6 font-display text-[clamp(2.75rem,9.5vw,7.75rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-ink">
          <span className="block sm:inline">{site.firstName} </span>
          <span className="spidey-extrude">
            {site.lastName}
          </span>
        </h1>

        {/* Asymmetric 12-column comic-cover spread beneath the masthead */}
        <div className="relative z-10 mt-8 grid items-stretch gap-6 lg:mt-10 lg:grid-cols-12">
          {/* Lead narrative comic panel (7 cols) */}
          <div
            className="comic-panel relative flex flex-col justify-between overflow-hidden rounded-[4px] border-[2.5px] border-panel-border bg-surface p-6 sm:p-8 lg:col-span-7"
            style={{ boxShadow: "var(--shadow-panel-cobalt)" }}
          >
            <div>
              <p className="max-w-xl font-display text-xl font-extrabold leading-snug text-ink sm:text-2xl">
                {site.headline}
              </p>
              <p className="mt-3 text-base font-medium text-muted">
                {site.tagline}
              </p>
            </div>

            <div className="mt-8">
              <div className="flex flex-wrap gap-3">
                <ComicButton href="/#projects">View projects →</ComicButton>
                <ComicButton
                  href={site.resumeHref}
                  download
                  variant="ghost"
                  aria-label="Download résumé (PDF)"
                  data-track-action="resume_download"
                  data-track-placement="hero"
                >
                  <span className="sm:hidden">Résumé (PDF)</span>
                  <span className="hidden sm:inline">Download résumé (PDF)</span>
                </ComicButton>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 text-sm">
                <a
                  className="text-link"
                  href={site.recruitingContact.emailHref}
                  data-track-action="contact_email_click"
                  data-track-placement="hero"
                >
                  Email
                </a>
                {github && (
                  <a
                    className="text-link"
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-action="outbound_social_click"
                    data-track-channel="github"
                    data-track-placement="hero"
                  >
                    GitHub
                  </a>
                )}
                {linkedin && (
                  <a
                    className="text-link"
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-action="outbound_social_click"
                    data-track-channel="linkedin"
                    data-track-placement="hero"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Framed cover portrait panel with classic comic narration caption box (5 cols) */}
          <figure
            className="comic-panel relative flex flex-col overflow-hidden rounded-[4px] border-[2.5px] border-panel-border bg-surface lg:col-span-5 lg:rotate-1"
            style={{ boxShadow: "var(--shadow-panel-crimson)" }}
          >
            <span
              aria-hidden="true"
              className="tabular-meta absolute left-3 top-3 z-20 rounded-[3px] border-2 border-panel-border bg-spidey px-2.5 py-0.5 font-display text-xs font-extrabold tracking-wider text-white"
              style={{
                transform: "rotate(-2deg)",
                boxShadow: "var(--shadow-panel-sm)",
              }}
            >
              №01 · SEATTLE
            </span>
            <div className="relative aspect-[4/3] w-full flex-1 bg-[#0d111b] sm:min-h-[240px]">
              <Image
                src="/images/about/miguel.jpg"
                alt="Miguel Casillas, away from the keyboard"
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                loading="eager"
                fetchPriority="high"
                className="object-cover object-[50%_28%]"
              />
            </div>
            <figcaption className="border-t-[2.5px] border-panel-border bg-amber-surface px-5 py-3.5 font-display text-sm font-extrabold text-ink">
              A little less screen time. A little more life.
            </figcaption>
          </figure>
        </div>

        {/* Crisp 3-cell comic gutter credentials strip */}
        <ul className="tabular-meta relative z-10 mt-7 grid gap-3 border-t-2 border-panel-border pt-5 text-sm font-semibold text-ink sm:grid-cols-3">
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2 shrink-0 bg-spidey" />
            Microsoft since 2018
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2 shrink-0 bg-web" />
            {site.education}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2 shrink-0 bg-amber-rim" />
            Based in {site.location}
          </li>
        </ul>
      </Container>
    </section>
  );
}
