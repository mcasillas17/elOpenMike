import { site, routes } from "@/lib/site";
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
              className={FOOTER_LINK_CLASS}
            >
              Resume
            </a>
          </li>
          {site.socials.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                className={FOOTER_LINK_CLASS}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={routes.feed} className={FOOTER_LINK_CLASS}>
              RSS
            </a>
          </li>
        </ul>
        <SpideyTrigger />
      </Container>
    </footer>
  );
}
