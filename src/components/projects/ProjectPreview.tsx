import Image from "next/image";
import type { Project } from "@/data/projects";

function hostnameFor(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function ProjectPreview({ project }: { project: Project }) {
  const image = project.images[0];
  if (image) {
    const portrait = project.mediaLayout === "portrait";
    if (portrait) {
      const leftScreen = project.images[1];
      const rightScreen = project.images[2];
      return (
        <div className="pointer-events-none relative flex h-full items-end justify-center overflow-hidden px-4 pt-11">
          {leftScreen && (
            <div
              aria-hidden="true"
              className="pointer-events-none relative -mr-10 hidden h-64 w-32 -rotate-6 overflow-hidden rounded-t-2xl border-2 border-panel-border bg-[#0c111d] opacity-85 transition-transform duration-300 sm:block motion-safe:group-hover:-translate-x-2 motion-safe:group-hover:-rotate-8"
              style={{ boxShadow: "var(--shadow-panel-sm)" }}
            >
              <Image
                src={leftScreen}
                alt=""
                fill
                sizes="128px"
                className="object-cover object-top"
              />
            </div>
          )}
          <div
            className="relative z-10 h-80 w-44 shrink-0 overflow-hidden rounded-t-2xl border-2 border-panel-border bg-[#0c111d]"
            style={{ boxShadow: "var(--shadow-panel-md)" }}
          >
            <Image
              src={image}
              alt={`${project.title} interface preview`}
              fill
              sizes="176px"
              className={
                project.imageFit === "contain"
                  ? "object-contain"
                  : "object-cover object-top"
              }
            />
          </div>
          {rightScreen && (
            <div
              aria-hidden="true"
              className="pointer-events-none relative -ml-10 hidden h-64 w-32 rotate-6 overflow-hidden rounded-t-2xl border-2 border-panel-border bg-[#0c111d] opacity-85 transition-transform duration-300 sm:block motion-safe:group-hover:translate-x-2 motion-safe:group-hover:rotate-8"
              style={{ boxShadow: "var(--shadow-panel-sm)" }}
            >
              <Image
                src={rightScreen}
                alt=""
                fill
                sizes="128px"
                className="object-cover object-top"
              />
            </div>
          )}
        </div>
      );
    }

    const domain = hostnameFor(project.liveUrl);
    if (domain) {
      return (
        <div className="pointer-events-none relative flex h-full flex-col justify-end overflow-hidden px-3 pt-12 sm:px-5">
          <div
            className="flex h-full flex-col overflow-hidden rounded-[4px] border-2 border-panel-border bg-[#0c111d]"
            style={{ boxShadow: "var(--shadow-panel-sm)" }}
          >
            <div
              aria-hidden="true"
              className="flex h-7 shrink-0 items-center justify-between border-b border-white/10 bg-[#131a2a] px-3"
            >
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#ef4444]" />
                <span className="size-2 rounded-full bg-[#f59e0b]" />
                <span className="size-2 rounded-full bg-[#22c55e]" />
              </span>
              <span className="font-mono text-xs font-medium text-[#9eb0cb]">
                {domain}
              </span>
              <span className="w-8" />
            </div>
            <div className="relative flex-1 bg-[#0c111d]">
              <Image
                src={image}
                alt={`${project.title} interface preview`}
                fill
                sizes="(max-width: 640px) 100vw, 640px"
                className={
                  project.imageFit === "contain"
                    ? "object-contain"
                    : "object-cover object-top"
                }
              />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="relative h-full overflow-hidden">
        <Image
          src={image}
          alt={`${project.title} interface preview`}
          fill
          sizes="(max-width: 640px) 100vw, 480px"
          className={
            project.imageFit === "contain"
              ? "object-contain"
              : "object-cover object-top"
          }
        />
      </div>
    );
  }

  if (project.preview?.kind === "quote") {
    return (
      <div className="flex h-full flex-col justify-center px-7 pb-6 pt-12">
        <blockquote className="max-w-xs font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
          &ldquo;{project.preview.quote}&rdquo;
        </blockquote>
        <p className="mt-2.5 text-sm font-medium text-muted">
          {project.preview.caption}
        </p>
      </div>
    );
  }

  if (project.preview?.kind === "flow") {
    return (
      <div
        role="img"
        aria-label={project.preview.label}
        className="flex h-full flex-col justify-center gap-4 px-5 pb-6 pt-12"
      >
        <p className="text-xs font-bold tracking-wide text-web-strong">
          {project.preview.label}
        </p>
        <div className="flex items-stretch gap-1">
          {project.preview.steps.map((step, index) => (
            <div key={step} className="flex min-w-0 flex-1 items-center">
              {index > 0 && (
                <span aria-hidden="true" className="px-1 font-extrabold text-spidey-strong">
                  →
                </span>
              )}
              <span className="flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center rounded-[4px] border-2 border-panel-border bg-surface px-2.5 py-2 text-center font-display text-xs font-bold leading-snug text-ink sm:text-sm">
                <span aria-hidden="true" className="tabular-meta mb-0.5 text-xs font-extrabold text-muted">
                  0{index + 1}
                </span>
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full items-center px-6 py-8">
      <p className="font-display text-xl font-bold leading-relaxed text-ink">
        {project.stack.join(" / ")}
      </p>
    </div>
  );
}
