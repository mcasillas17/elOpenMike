import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SpideyTrigger } from "@/components/spidey/SpideyTrigger";

const FOOTER_LINK_CLASS =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] px-1 text-sm text-muted transition-colors hover:text-web-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan";

export function Footer() {
  return (
    <footer className="border-t border-edge py-10">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-5">
          <li>
            <a
              href={site.resumeHref}
              download
              data-track-action="resume_download"
              data-track-placement="footer"
              className={FOOTER_LINK_CLASS}
            >
              Resume
            </a>
          </li>
          {site.socials.map((s) => {
            const label = s.label.toLowerCase();
            const isEmail = label === "email";
            return (
              <li key={s.href}>
                <a
                  href={s.href}
                  className={FOOTER_LINK_CLASS}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  data-track-action={isEmail ? "contact_email_click" : "outbound_social_click"}
                  data-track-channel={isEmail ? undefined : label}
                  data-track-placement="footer"
                >
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
        <SpideyTrigger />
      </Container>
    </footer>
  );
}
