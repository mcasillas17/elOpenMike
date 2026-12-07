"use client";

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { track } from "@/lib/telemetry/client";
import type { CAROUSEL_DIRECTIONS } from "@/lib/telemetry/events";

function galleryId(prefix: string): string {
  return (
    prefix
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "gallery"
  );
}

// Dependency-free image carousel with touch swipe, keyboard arrow navigation,
// Atmospheric Glass floating controls, and accessible slide announcements.
export function Carousel({
  images,
  altPrefix = "Photo",
  className = "",
  aspectClassName = "aspect-[4/3]",
  imageFit = "cover",
}: {
  images: string[];
  altPrefix?: string;
  className?: string;
  aspectClassName?: string;
  imageFit?: "cover" | "contain";
}) {
  const [index, setIndex] = useState(0);
  const statusId = useId();
  const dragStartX = useRef<number | null>(null);
  const count = images.length;
  if (count === 0) return null;

  const go = (to: number, direction: (typeof CAROUSEL_DIRECTIONS)[number]) => {
    setIndex((to + count) % count);
    track({ action: "carousel_step", gallery: galleryId(altPrefix), direction });
  };

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (count <= 1) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1, "key");
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1, "key");
    }
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (count <= 1 || e.pointerType === "mouse") return;
    dragStartX.current = e.clientX;
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    if (dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(deltaX) >= 40) {
      go(deltaX < 0 ? index + 1 : index - 1, "swipe");
    }
  }

  function clearDrag() {
    dragStartX.current = null;
  }

  return (
    <div
      className={`relative ${className}`.trim()}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${altPrefix} photos`}
      onKeyDown={onKeyDown}
    >
      <p id={statusId} className="sr-only" role="status" aria-live="polite">
        {altPrefix} photo {index + 1} of {count}
      </p>
      <div
        className={`relative ${aspectClassName} overflow-hidden touch-pan-y`}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={clearDrag}
      >
        <div
          className="flex h-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((src, i) => (
            <div
              key={src}
              className="relative h-full w-full shrink-0"
              aria-hidden={i !== index}
            >
              <Image
                src={src}
                alt={`${altPrefix} — photo ${i + 1} of ${count}`}
                fill
                sizes="(max-width: 640px) 100vw, 40vw"
                className={
                  imageFit === "contain"
                    ? "bg-canvas object-contain"
                    : "object-cover"
                }
              />
            </div>
          ))}
        </div>
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1, "prev")}
            aria-label="Previous photo"
            aria-describedby={statusId}
            className="absolute left-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-web"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#0d111a]/80 text-white backdrop-blur-md transition-colors hover:border-spidey hover:bg-[#0d111a]"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12.5 5L7.5 10l5 5" />
              </svg>
            </span>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1, "next")}
            aria-label="Next photo"
            aria-describedby={statusId}
            className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-web"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#0d111a]/80 text-white backdrop-blur-md transition-colors hover:border-spidey hover:bg-[#0d111a]"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7.5 5l5 5-5 5" />
              </svg>
            </span>
          </button>
          <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
            <div className="pointer-events-auto inline-flex items-center rounded-full border border-white/20 bg-[#0d111a]/80 px-1 backdrop-blur-md">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => go(i, "dot")}
                  aria-label={`Go to photo ${i + 1}`}
                  aria-current={i === index}
                  aria-describedby={statusId}
                  className="group flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-web"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full transition-colors ${
                      i === index
                        ? "bg-[#38bdf8]"
                        : "bg-white/50 group-hover:bg-white/85"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
