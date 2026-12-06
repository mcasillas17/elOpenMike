import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CasefileArchive } from "@/components/projects/CasefileArchive";
import { routes, metadataFor } from "@/lib/site";

// Metadata title stays "Projects" for searchability (per spec §1 out-of-scope).
// Visible h1 is "The Casefile."
export const metadata: Metadata = metadataFor(
  routes.projects,
  "Projects",
  "Things I've built — personal projects and open-source work.",
);

export default function ProjectsPage() {
  return (
    <Container className="py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="mb-3 h-1 w-10 rounded-[2px] bg-gradient-to-r from-spidey to-web-strong"
      />
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
        The <span className="spidey-extrude">Casefile</span>
      </h1>
      <p className="mt-3 max-w-xl leading-relaxed text-muted">
        Products, developer tools, and games I&rsquo;ve designed, built, and made my own.
      </p>
      <CasefileArchive />
    </Container>
  );
}
