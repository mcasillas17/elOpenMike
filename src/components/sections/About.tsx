import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Carousel } from "@/components/ui/Carousel";
import { about } from "@/data/about";
import { clips } from "@/data/comedy";
import { routes, site } from "@/lib/site";

export function About() {
  const stageClip = clips[1] ?? clips[0];
  return (
    <Section id="about" title={about.headline} className="border-t border-edge/60">
      <div className="grid items-start gap-10 md:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div>
          {about.bio.map((p) => (
            <p
              key={p}
              className="mb-5 max-w-prose text-base leading-relaxed text-ink/90 last:mb-0 sm:text-lg"
            >
              {p}
            </p>
          ))}
          <dl className="mt-7 grid gap-5 border-y border-edge py-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold text-web-strong">Based in</dt>
              <dd className="mt-1 font-display font-bold text-ink">{site.location}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-web-strong">Education</dt>
              <dd className="mt-1 font-display font-bold text-ink">{site.education}</dd>
            </div>
          </dl>
          <p className="mt-7 font-display text-base font-extrabold text-ink">
            A few interests that show up in my work
          </p>
          <ul className="mt-3 flex flex-wrap gap-2.5 text-sm">
            {about.projectInterests.map((interest) => (
              <li key={interest.slug}>
                <Link
                  className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-[4px] border border-panel-border bg-surface/80 px-3.5 font-medium text-ink transition-colors hover:border-web-strong hover:text-web-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
                  href={routes.projectDetail(interest.slug)}
                  data-track-action="project_open"
                  data-track-slug={interest.slug}
                  data-track-surface="about"
                >
                  {interest.label}
                  <span aria-hidden="true" className="text-web-strong">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {about.facts.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {about.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="mx-auto w-full max-w-sm space-y-6">
          <figure
            className="comic-panel overflow-hidden rounded-[4px] border-2 border-panel-border bg-surface ring-1 ring-inset ring-white/10 md:-rotate-1"
            style={{ boxShadow: "var(--shadow-panel-lg)" }}
          >
            {about.turing.images.length > 0 ? (
              <Carousel
                images={about.turing.images}
                altPrefix="Turing"
                aspectClassName="aspect-[3/4]"
              />
            ) : (
              <div className="relative aspect-[3/4]">
                <div
                  aria-hidden="true"
                  className="h-full w-full bg-surface"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, rgba(27,111,227,.3), rgba(230,36,41,.24))",
                  }}
                />
              </div>
            )}
            <figcaption className="border-t-2 border-panel-border px-4 py-3.5 text-sm text-muted">
              {about.turing.caption}
            </figcaption>
          </figure>
          {stageClip && (
            <figure
              className="comic-panel ml-auto w-5/6 overflow-hidden rounded-[4px] border-2 border-panel-border bg-surface ring-1 ring-inset ring-white/10 md:rotate-1"
              style={{ boxShadow: "var(--shadow-panel-crimson)" }}
            >
              <Image
                src={stageClip.posterSrc}
                alt="Miguel performing stand-up in Seattle"
                width={1280}
                height={720}
                sizes="320px"
                className="h-auto w-full"
              />
              <figcaption className="border-t-2 border-panel-border px-4 py-3.5 text-sm">
                <p className="font-display font-bold text-ink">
                  Off the keyboard, on the mic.
                </p>
                <Link className="text-link mt-1" href={routes.comedy}>
                  Watch stand-up →
                </Link>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </Section>
  );
}
