"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import {
  getCasefileProjects,
  projects,
  projectCategories,
  type ProjectCategory,
} from "@/data/projects";
import { track } from "@/lib/telemetry/client";

export function CasefileArchive() {
  const [selected, setSelected] = useState<"all" | ProjectCategory>("all");
  const total = projects.length;

  function chooseCategory(category: "all" | ProjectCategory) {
    setSelected(category);
    track({ action: "casefile_filter", category });
  }

  const visibleCategories =
    selected === "all"
      ? projectCategories
      : projectCategories.filter((c) => c.id === selected);

  return (
    <>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y-2 border-panel-border py-4">
        {/* Interactive segmented filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="js-only flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selected === "all"}
            onClick={() => chooseCategory("all")}
            className={`pressable inline-flex min-h-11 items-center gap-2 rounded-[4px] border-2 px-4 font-display text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-web ${
              selected === "all"
                ? "border-panel-border bg-spidey text-white"
                : "border-panel-border bg-surface text-ink hover:border-web"
            }`}
            style={{ boxShadow: "var(--shadow-panel-sm)" }}
          >
            <span>All</span>
            <span aria-hidden="true" className="tabular-meta text-xs">
              {total}
            </span>
          </button>
          {projectCategories.map((category) => {
            const count = projects.filter(
              (p) => p.category === category.id,
            ).length;
            const active = selected === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => chooseCategory(category.id)}
                className={`pressable inline-flex min-h-11 items-center gap-2 rounded-[4px] border-2 px-4 font-display text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-web ${
                  active
                    ? "border-panel-border bg-web text-white"
                    : "border-panel-border bg-surface text-ink hover:border-web"
                }`}
                style={{ boxShadow: "var(--shadow-panel-sm)" }}
              >
                <span>{category.label}</span>
                <span aria-hidden="true" className="tabular-meta text-xs">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Accessible section jump links (also works with no JS) */}
        <nav aria-label="Project categories" className="flex flex-wrap gap-3">
          {projectCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              onClick={() => setSelected("all")}
              className="text-link text-sm font-semibold"
            >
              {category.label}
            </a>
          ))}
        </nav>
      </div>

      {visibleCategories.map((category) => {
        const entries = getCasefileProjects(category.id);
        return (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-heading`}
            className="mt-14 scroll-mt-24"
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-edge pb-3">
              <h2
                id={`${category.id}-heading`}
                className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
              >
                {category.label}
              </h2>
              <span className="tabular-meta text-sm font-semibold text-muted">
                {entries.length} {entries.length === 1 ? "issue" : "issues"}
              </span>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
              {entries.map((project, catPos) => {
                const index = projects.indexOf(project);
                const isLeadProduct =
                  category.id === "products" && catPos === 0;
                const remainingCount =
                  category.id === "products"
                    ? entries.length - 1
                    : entries.length;
                const isTrailingOrphan =
                  !isLeadProduct &&
                  catPos === entries.length - 1 &&
                  remainingCount % 2 === 1;
                return (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    index={index}
                    variant={
                      isLeadProduct
                        ? "spotlight"
                        : isTrailingOrphan
                          ? "wide"
                          : "uniform"
                    }
                    issueNumber={String(total - index).padStart(2, "0")}
                    headingLevel={3}
                    surface="casefile"
                    className={
                      isLeadProduct || isTrailingOrphan
                        ? "md:col-span-12"
                        : "md:col-span-6"
                    }
                  />
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}
