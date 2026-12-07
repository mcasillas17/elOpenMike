import Link from "next/link";
import type { Project } from "@/data/projects";
import { ComicPanel } from "@/components/ui/comic/ComicPanel";
import { IssueTag } from "@/components/ui/comic/IssueTag";
import { PowMark } from "@/components/ui/comic/PowMark";
import { getTint, getMark } from "@/lib/projectVisuals";
import { routes } from "@/lib/site";
import { ProjectPreview } from "./ProjectPreview";

export type ProjectCardVariant =
  | "spotlight"
  | "large"
  | "tall"
  | "wide"
  | "small"
  | "feature"
  | "aux"
  | "uniform";

export type ProjectCardHeadingLevel = 2 | 3;

type Props = {
  project: Project;
  index: number;
  variant: ProjectCardVariant;
  issueNumber: string;
  headingLevel: ProjectCardHeadingLevel;
  surface?: "home" | "casefile";
  className?: string;
};

const TITLE_SIZE: Record<ProjectCardVariant, string> = {
  spotlight: "text-3xl sm:text-4xl",
  large: "text-2xl sm:text-3xl",
  feature: "text-2xl sm:text-3xl",
  tall: "text-xl",
  wide: "text-2xl",
  aux: "text-xl",
  uniform: "text-xl sm:text-2xl",
  small: "text-xl",
};

const ISSUE_VARIANT_BY_INDEX = ["red", "blue", "dark"] as const;
const ISSUE_ROTATE_BY_INDEX = [-2, 2, -1] as const;

export function ProjectCard({
  project,
  index,
  variant,
  issueNumber,
  headingLevel,
  surface = "home",
  className = "",
}: Props) {
  const tint = getTint(project, index);
  const mark = getMark(project, index);
  const issueVariant =
    ISSUE_VARIANT_BY_INDEX[index % ISSUE_VARIANT_BY_INDEX.length];
  const issueRotate =
    ISSUE_ROTATE_BY_INDEX[index % ISSUE_ROTATE_BY_INDEX.length];
  const isSpotlight = variant === "spotlight";
  const isFeatured =
    variant === "large" || variant === "feature" || isSpotlight;
  const isWide = variant === "wide";
  const label = index === 0 ? "NEW" : undefined;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const topStack = project.stack.slice(0, 4);

  return (
    <ComicPanel
      tint={tint}
      className={`project-card group flex h-full w-full ${
        isSpotlight
          ? "flex-col lg:grid lg:grid-cols-[1.25fr_1fr]"
          : isWide
            ? "flex-col md:flex-row"
            : "flex-col"
      } ${className}`}
    >
      <IssueTag
        number={issueNumber}
        label={label}
        variant={issueVariant}
        rotate={issueRotate}
      />
      {mark && (
        <PowMark
          word={mark}
          color={index % 2 === 0 ? "spidey" : "web"}
          rotate={isFeatured ? 6 : -5}
        />
      )}
      <div
        className={`relative shrink-0 ${
          project.images.length > 0 ? "bg-canvas/75" : "bg-canvas/70"
        } ${
          isSpotlight
            ? "h-64 border-b-2 border-panel-border sm:h-80 lg:h-full lg:min-h-[340px] lg:border-b-0 lg:border-r-2"
            : isWide
              ? "h-44 border-b-2 border-panel-border md:h-auto md:w-[46%] md:border-b-0 md:border-r-2"
              : isFeatured
                ? "h-60 border-b-2 border-panel-border sm:h-72"
                : "h-44 border-b-2 border-panel-border sm:h-52"
        }`}
      >
        <ProjectPreview project={project} />
      </div>
      <div
        className={`flex flex-1 flex-col p-5 sm:p-6 ${
          isSpotlight
            ? "justify-between lg:p-8"
            : isWide
              ? "md:justify-center md:p-8"
              : ""
        }`}
      >
        <div>
          <Heading
            className={`font-display font-extrabold leading-[1.08] tracking-tight text-ink ${TITLE_SIZE[variant]}`}
            style={{ textShadow: "var(--text-shadow-card-title)" }}
          >
            <Link
              href={routes.projectDetail(project.slug)}
              data-track-action="project_open"
              data-track-slug={project.slug}
              data-track-surface={surface}
              className="after:absolute after:inset-0 after:z-10 after:content-[''] group-hover:text-web-strong"
            >
              {project.title}
            </Link>
          </Heading>
          <p className="mt-3 text-sm leading-relaxed text-ink/90 sm:text-base">
            {project.cardSummary ?? project.summary}
          </p>
          {isSpotlight && project.highlights.length > 0 && (
            <ul className="mt-4 space-y-2 border-t border-edge pt-4 text-sm leading-relaxed text-muted">
              {project.highlights.slice(0, 2).map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 bg-spidey"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {topStack.length > 0 && (
            <p className="tabular-meta mt-4 text-xs font-semibold text-muted">
              {topStack.join(" · ")}
            </p>
          )}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-sm font-semibold">
          <p aria-hidden="true" className="inline-flex min-h-11 items-center gap-1 text-web-strong">
            Explore project <span className="inline-block transition-transform motion-safe:group-hover:translate-x-1">→</span>
          </p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track-action="project_live_click"
              data-track-slug={project.slug}
              data-track-surface={surface}
              className="text-link relative z-20"
            >
              Try it live <span aria-hidden="true" className="ml-1">↗</span>
              <span className="sr-only"> — {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </ComicPanel>
  );
}
