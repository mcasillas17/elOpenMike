import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ComicPanel } from "@/components/ui/comic/ComicPanel";
import { LinkButton } from "@/components/ui/Button";
import { routes } from "@/lib/site";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] items-center justify-center py-16">
      <ComicPanel tint="cover" className="w-full max-w-lg p-8 text-center sm:p-10">
        <div className="relative z-10">
          <p className="verse-chroma tabular-meta font-display text-7xl font-extrabold text-spidey-strong">
            404
          </p>
          <h1 className="mt-4 font-display text-2xl font-extrabold text-ink">
            This page got webbed up.
          </h1>
          <p className="mt-2 text-muted">
            The thing you&#x2019;re looking for swung off somewhere else.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <LinkButton href={routes.home}>Back home</LinkButton>
            <LinkButton href={routes.projects} variant="secondary">
              View projects
            </LinkButton>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 text-sm">
            <Link className="text-link" href={routes.blog}>
              Writing
            </Link>
            <Link className="text-link" href={routes.comedy}>
              Comedy
            </Link>
          </div>
        </div>
      </ComicPanel>
    </Container>
  );
}
