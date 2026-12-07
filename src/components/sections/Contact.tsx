import { Container } from "@/components/ui/Container";
import { ComicButton } from "@/components/ui/comic/ComicButton";
import { ComicBackdrop } from "@/components/ui/comic/ComicBackdrop";
import { WebCorner } from "@/components/ui/WebCorner";
import { site } from "@/lib/site";
import { CopyEmail } from "@/components/ui/CopyEmail";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-anchor border-t-[3px] border-panel-border bg-surface/60 py-16 sm:py-24"
    >
      <Container>
        <div
          className="comic-panel comic-field relative overflow-hidden rounded-[4px] border-[2.5px] border-panel-border bg-surface p-7 sm:p-12"
          style={{ boxShadow: "var(--shadow-panel-crimson)" }}
        >
          <ComicBackdrop />
          <WebCorner
            corner="top-left"
            className="left-0 top-0 text-ink opacity-20"
          />
          <WebCorner
            corner="bottom-right"
            className="bottom-0 right-0 text-ink opacity-25"
          />
          <div className="relative z-10 grid items-end gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
            <div>
              <div
                aria-hidden="true"
                className="mb-4 h-1.5 w-16 rounded-[2px] bg-gradient-to-r from-spidey via-amber-rim to-web"
              />
              <h2
                id="contact-title"
                className="font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl"
              >
                Let&apos;s build something{" "}
                <span className="spidey-extrude">
                  worthwhile.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                A backend challenge, a platform that needs to grow, or an interesting
                AI problem. I&apos;m open to conversations about senior engineering
                roles and the work behind them.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ComicButton
                  href={site.recruitingContact.emailHref}
                  data-track-action="contact_email_click"
                  data-track-placement="contact"
                >
                  Email me ↗
                </ComicButton>
                <a
                  className="text-link text-sm"
                  href={site.resumeHref}
                  download
                  data-track-action="resume_download"
                  data-track-placement="contact"
                >
                  Download résumé (PDF)
                </a>
              </div>
            </div>
            <div className="border-t-2 border-panel-border pt-6 lg:border-l-2 lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-xs font-extrabold text-web-strong">
                Direct line
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  className="text-link text-sm font-semibold text-ink sm:text-base"
                  href={site.recruitingContact.emailHref}
                  data-track-action="contact_email_click"
                  data-track-placement="contact"
                >
                  {site.email}
                </a>
                <CopyEmail email={site.email} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
