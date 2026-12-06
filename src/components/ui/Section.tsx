import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-anchor py-16 sm:py-20 ${className}`.trim()}>
      <Container>
        <Reveal>
          {eyebrow ? (
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-web-strong">
              {eyebrow}
            </p>
          ) : (
            <div
              aria-hidden="true"
              className="mb-3 h-1 w-10 rounded-[2px] bg-gradient-to-r from-spidey to-web-strong"
            />
          )}
          <h2
            id={`${id}-title`}
            className={`${eyebrow ? "mt-2" : ""} font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl`}
          >
            {title}
          </h2>
          <div className="mt-7 sm:mt-9">{children}</div>
        </Reveal>
      </Container>
    </section>
  );
}
