import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ComicPanel } from "@/components/ui/comic/ComicPanel";
import { IssueTag } from "@/components/ui/comic/IssueTag";
import {
  ComicButton,
} from "@/components/ui/comic/ComicButton";
import { Carousel } from "@/components/ui/Carousel";
import { YouTubeEmbed } from "@/components/comedy/YouTubeEmbed";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";
import { ProjectWriting } from "@/components/projects/ProjectWriting";
import { getProject, getAllSlugs, projects } from "@/data/projects";
import { getTint } from "@/lib/projectVisuals";
import { routes, metadataFor } from "@/lib/site";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return metadataFor(routes.projectDetail(slug), project.title, project.summary);
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const issueNumber = String(projects.length - index).padStart(2, "0");
  const tint = getTint(project, index);
  const usesPortraitMedia = project.mediaLayout === "portrait";

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-4xl">
        <Link
          href={routes.projects}
          className="inline-flex min-h-11 items-center rounded-[4px] px-1 text-sm text-muted transition-colors hover:text-web-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
        >
          ← Back to The Casefile
        </Link>

        <div className={`mt-6 ${usesPortraitMedia ? "grid items-start gap-7 md:grid-cols-[1.2fr_0.8fr]" : ""}`}>
          <div>
            <ComicPanel tint={tint} className="p-6 pt-14 sm:p-8 sm:pt-16">
              <IssueTag number={issueNumber} label={project.year} variant="red" rotate={-2} />
              <div className="relative z-10">
                <h1
                  className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl"
                  style={{ textShadow: "var(--text-shadow-cover-title)" }}
                >
                  {project.title}
                </h1>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-ink/90">{project.summary}</p>
                {project.tags.length > 0 && (
                  <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted">
                    {project.tags.map((tag, i) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        {i > 0 && <span aria-hidden="true">·</span>}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </p>
                )}
                {project.stack.length > 0 && (
                  <p className="mt-2 text-sm font-medium text-web-strong">{project.stack.join(" · ")}</p>
                )}
              </div>
            </ComicPanel>
            {(project.liveUrl || project.repoUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <ComicButton
                    href={project.liveUrl}
                    target="_blank"
                    variant="primary"
                    data-track-action="project_live_click"
                    data-track-slug={project.slug}
                    data-track-surface="detail"
                  >
                    Live demo
                  </ComicButton>
                )}
                {project.repoUrl && (
                  <ComicButton
                    href={project.repoUrl}
                    target="_blank"
                    variant="ghost"
                    data-track-action="project_source_click"
                    data-track-slug={project.slug}
                    data-track-surface="detail"
                  >
                    View Source
                  </ComicButton>
                )}
              </div>
            )}
          </div>

          {project.youtubeId && (
            <div className="mt-8">
              <YouTubeEmbed
                youtubeId={project.youtubeId}
                title={`${project.title} — trailer`}
                surface="project_detail"
              />
            </div>
          )}
          {!project.youtubeId && project.images.length > 0 && (
            <figure
              className={`${
                usesPortraitMedia ? "mx-auto w-full max-w-sm" : "mt-8"
              }`}
            >
              <div
                className="comic-panel overflow-hidden rounded-[4px] border-2 border-panel-border bg-surface ring-1 ring-inset ring-white/10"
                style={{ boxShadow: "var(--shadow-panel-lg)" }}
              >
                <Carousel
                  images={project.images}
                  altPrefix={`${project.title} screenshot`}
                  aspectClassName={usesPortraitMedia ? "aspect-[9/16]" : "aspect-video"}
                  imageFit={project.imageFit ?? (usesPortraitMedia ? "contain" : "cover")}
                />
              </div>
              {project.mediaCredit && (
                <figcaption className="mt-2 text-xs leading-relaxed text-muted">
                  <a href={project.mediaCredit.href} className="inline-flex min-h-11 items-center rounded-[4px] underline underline-offset-4 hover:text-web-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan">
                    {project.mediaCredit.label}
                  </a>
                </figcaption>
              )}
            </figure>
          )}
        </div>

        {!project.youtubeId && project.images.length === 0 && project.preview && (
          <div className="mt-8 h-56 overflow-hidden rounded-[4px] border-2 border-panel-border bg-surface/60">
            <ProjectPreview project={project} />
          </div>
        )}

        {project.highlights.length > 0 && (
          <section className="mt-12" aria-labelledby="project-features">
            <div
              aria-hidden="true"
              className="mb-3 h-1 w-10 rounded-[2px] bg-gradient-to-r from-spidey to-web-strong"
            />
            <h2
              id="project-features"
              className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              What it does
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.highlights.map((h, i) => (
                <ComicPanel key={h} tint="blue" className="p-5">
                  <span
                    aria-hidden="true"
                    className="tabular-meta relative z-10 block font-display text-sm font-extrabold tracking-wider text-spidey-strong"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="relative z-10 mt-2 text-sm leading-relaxed text-ink sm:text-base">{h}</p>
                </ComicPanel>
              ))}
            </div>
          </section>
        )}

        {project.vision && (
          <section className="mt-12 border-t border-edge pt-8" aria-labelledby="project-vision">
            <h2 id="project-vision" className="font-display text-2xl font-extrabold tracking-tight text-ink">
              Vision
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">{project.vision}</p>
          </section>
        )}
        <ProjectWriting projectSlug={slug} />
        <ProjectNavigation project={project} />
      </div>
    </Container>
  );
}
