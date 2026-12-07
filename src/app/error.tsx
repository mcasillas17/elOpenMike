"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { ComicPanel } from "@/components/ui/comic/ComicPanel";
import { Button, LinkButton } from "@/components/ui/Button";
import { routes, site } from "@/lib/site";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[60vh] items-center justify-center py-16">
      <ComicPanel tint="red" className="w-full max-w-lg p-8 text-center sm:p-10">
        <div className="relative z-10">
          <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Something snapped.
          </h1>
          <p className="mt-3 text-muted">
            An unexpected error interrupted this page. Try reloading, or head back to the homepage.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button onClick={() => reset()}>Try again</Button>
            <LinkButton href={routes.home} variant="secondary">
              Back home
            </LinkButton>
          </div>
          <div className="mt-4">
            <a className="text-link text-sm" href={site.recruitingContact.emailHref}>
              Email Miguel
            </a>
          </div>
        </div>
      </ComicPanel>
    </Container>
  );
}
