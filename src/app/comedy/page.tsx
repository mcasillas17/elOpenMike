import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { YouTubeEmbed } from "@/components/comedy/YouTubeEmbed";
import { PhotoGallery } from "@/components/comedy/PhotoGallery";
import { clips, photos } from "@/data/comedy";
import { routes, metadataFor } from "@/lib/site";

export const metadata: Metadata = metadataFor(
  routes.comedy,
  "Comedy",
  "Stand-up clips and photos.",
);

export default function ComedyPage() {
  return (
    <Container className="py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="mb-3 h-1 w-10 rounded-[2px] bg-gradient-to-r from-spidey to-web-strong"
      />
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
        Stand-up
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Away from the keyboard, I write jokes and take them to the mic.
        These two sets are from Seattle, July 2023.
      </p>

      {clips.length > 0 && (
        <section aria-labelledby="video-archive" className="mt-12">
          <div className="border-t border-edge pt-6">
            <h2 id="video-archive" className="font-display text-2xl font-extrabold tracking-tight text-ink">
              Video archive
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              YouTube only loads when you press play. You can also watch each
              set directly on YouTube.
            </p>
          </div>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {clips.map((c) => (
              <YouTubeEmbed
                key={c.youtubeId}
                youtubeId={c.youtubeId}
                title={c.title}
                posterSrc={c.posterSrc}
              />
            ))}
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section aria-labelledby="comedy-photos" className="mt-14 border-t border-edge pt-8">
          <h2 id="comedy-photos" className="font-display text-2xl font-extrabold tracking-tight text-ink">
            Photos
          </h2>
          <div className="mt-5">
            <PhotoGallery photos={photos} />
          </div>
        </section>
      )}
    </Container>
  );
}
