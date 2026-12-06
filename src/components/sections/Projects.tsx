import { Section } from "@/components/ui/Section";
import { ComicLinkButton } from "@/components/ui/comic/ComicButton";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects, featuredProjects } from "@/data/projects";
import { routes } from "@/lib/site";

const SPREAD_LAYOUT = [
  { span: "md:col-span-12", variant: "spotlight" as const },
  { span: "md:col-span-7", variant: "feature" as const },
  { span: "md:col-span-5", variant: "feature" as const },
  { span: "md:col-span-7", variant: "uniform" as const },
  { span: "md:col-span-5", variant: "uniform" as const },
  { span: "md:col-span-12", variant: "wide" as const },
];

export function Projects() {
  return (
    <Section id="projects" title="Selected Projects">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <p className="max-w-xl leading-relaxed text-muted">
          Lesson planning for teachers, live World Cup brackets, local-first
          Android apps, and private AI systems. A few things I&apos;ve designed
          and built.
        </p>
        <ComicLinkButton href={routes.projects} variant="primary">
          All projects →
        </ComicLinkButton>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {featuredProjects.map((project, position) => {
          const index = projects.indexOf(project);
          const slot = SPREAD_LAYOUT[position] ?? {
            span: "md:col-span-6",
            variant: "uniform" as const,
          };
          return (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              variant={slot.variant}
              issueNumber={String(projects.length - index).padStart(2, "0")}
              headingLevel={3}
              className={slot.span}
            />
          );
        })}
      </div>
    </Section>
  );
}
