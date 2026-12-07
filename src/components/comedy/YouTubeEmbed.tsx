"use client";

import Image from "next/image";
import { useState } from "react";
import { track } from "@/lib/telemetry/client";
import type { COMEDY_SURFACES } from "@/lib/telemetry/events";

// Local posters (or a graphic fallback) keep YouTube unloaded until play.
export function YouTubeEmbed({
  youtubeId,
  title,
  posterSrc,
  surface = "comedy",
}: {
  youtubeId: string;
  title: string;
  posterSrc?: string;
  surface?: (typeof COMEDY_SURFACES)[number];
}) {
  const [playing, setPlaying] = useState(false);

  function startPlayback() {
    setPlaying(true);
    track({ action: "comedy_play", clip: youtubeId, surface });
  }

  return (
    <figure
      className="comic-panel min-w-0 overflow-hidden rounded-[4px] border-2 border-panel-border bg-surface ring-1 ring-inset ring-white/10"
      style={{ boxShadow: "var(--shadow-panel-lg)" }}
    >
      <div className="relative aspect-video min-h-[200px] w-full overflow-hidden">
        {playing ? (
          <iframe
            ref={(frame) => frame?.focus()}
            className="absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-verse-cyan"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
            title={title}
            loading="lazy"
            // YouTube requires a Referer; send only the origin across sites.
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={startPlayback}
            aria-label={`Play: ${title}`}
            className="group absolute inset-0 block min-h-11 min-w-11 w-full bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-verse-cyan"
          >
            {posterSrc ? (
              <Image
                src={posterSrc}
                alt=""
                fill
                sizes="(min-width: 1280px) 640px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <>
                <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(27,111,227,0.55),transparent_40%),radial-gradient(circle_at_75%_70%,rgba(230,36,41,0.5),transparent_45%),linear-gradient(135deg,#0d1424,#172033)]" />
                <span aria-hidden="true" className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1.5px)] [background-size:8px_8px]" />
              </>
            )}
            <span aria-hidden="true" className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full border border-white/25 bg-[#0d111a]/85 py-1 pl-1 pr-4 text-sm font-semibold text-white shadow-lg backdrop-blur-md">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-spidey transition-colors group-hover:bg-spidey-dark">
                <svg viewBox="0 0 20 20" className="h-4 w-4 translate-x-0.5" fill="currentColor">
                  <path d="M5 3.8v12.4a.8.8 0 0 0 1.22.68l10.2-6.2a.8.8 0 0 0 0-1.36L6.22 3.12A.8.8 0 0 0 5 3.8Z" />
                </svg>
              </span>
              Play video
            </span>
          </button>
        )}
      </div>
      <figcaption className="border-t border-edge p-5">
        <p className="font-display text-lg font-bold leading-snug text-ink">
          {title}
        </p>
        <a
          href={`https://www.youtube.com/watch?v=${youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          data-track-action="outbound_social_click"
          data-track-channel="youtube"
          data-track-placement="comedy"
          className="mt-2 inline-flex min-h-11 min-w-11 items-center gap-2 rounded-[4px] text-sm font-semibold text-web-strong underline decoration-web-strong/50 underline-offset-4 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
        >
          Watch on YouTube <span aria-hidden="true">↗</span>
          <span className="sr-only">: {title} (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}
