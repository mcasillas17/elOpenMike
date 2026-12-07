"use client";

import { useState } from "react";
import { experience, type Role } from "@/data/experience";
import { site } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/telemetry/client";

function roleSlug(focus: string): string {
  return focus
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function RoleHeading({
  role,
  companyLocation,
  showStackPreview = false,
}: {
  role: Role;
  companyLocation?: string;
  showStackPreview?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
      <div className="min-w-0">
        <h4 className="font-display text-lg font-bold text-ink">
          {role.title}
          <span className="mt-1 block text-base font-medium text-web-strong">
            {role.focus}
          </span>
        </h4>
        {showStackPreview && role.stack && role.stack.length > 0 && (
          <p className="mt-1.5 text-xs font-medium text-muted">
            {role.stack.join(" · ")}
          </p>
        )}
      </div>
      <span className="tabular-meta text-sm font-medium text-muted">
        {role.start} – {role.end}
        {role.location && role.location !== companyLocation
          ? ` · ${role.location}`
          : ""}
      </span>
    </div>
  );
}

function RoleDetails({
  role,
  showStack = true,
}: {
  role: Role;
  showStack?: boolean;
}) {
  return (
    <div className="mt-5 max-w-prose">
      <ul className="list-disc space-y-3 pl-5 text-sm leading-6 text-ink sm:text-base sm:leading-7">
        {role.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      {showStack && role.stack && role.stack.length > 0 && (
        <p className="mt-5 text-sm font-medium text-muted">
          {role.stack.join(" · ")}
        </p>
      )}
    </div>
  );
}

export function Experience() {
  const employers: { company: string; roles: Role[] }[] = [];
  for (const role of experience) {
    const previous = employers.at(-1);
    if (previous?.company === role.company) previous.roles.push(role);
    else employers.push({ company: role.company, roles: [role] });
  }

  const collapsibleKeys = experience
    .slice(1)
    .map((role) => `${role.title}-${role.start}`);
  const [openKeys, setOpenKeys] = useState<Set<string>>(() => new Set());
  const allOpen =
    collapsibleKeys.length > 0 &&
    collapsibleKeys.every((key) => openKeys.has(key));

  function toggleAll() {
    const nextOpen = !allOpen;
    setOpenKeys(nextOpen ? new Set(collapsibleKeys) : new Set());
    track({
      action: "experience_expand",
      target: nextOpen ? "all" : "collapse_all",
    });
  }

  function handleToggle(key: string, focus: string, isOpen: boolean) {
    setOpenKeys((prev) => {
      const wasOpen = prev.has(key);
      if (isOpen && !wasOpen) {
        track({
          action: "experience_expand",
          target: "role",
          role: roleSlug(focus),
        });
      }
      const next = new Set(prev);
      if (isOpen) next.add(key);
      else next.delete(key);
      return next;
    });
  }

  return (
    <Section id="experience" title="Experience" className="border-t border-edge/60">
      <div className="grid gap-10 lg:grid-cols-[0.82fr_1.48fr] lg:items-start lg:gap-12">
        {/* Sticky editorial career anchor column */}
        <div className="lg:sticky lg:top-24">
          <p className="leading-relaxed text-muted">
            Platform work at Microsoft, from telemetry SDKs and scheduling to
            AI-powered messaging.
          </p>
          <p
            aria-hidden="true"
            className="tabular-meta mt-5 font-display text-4xl font-extrabold leading-none tracking-tight text-web-strong sm:text-5xl"
          >
            2018—NOW
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              href={site.resumeHref}
              download
              variant="secondary"
              data-track-action="resume_download"
              data-track-placement="experience"
            >
              Download résumé (PDF)
            </Button>
            {collapsibleKeys.length > 0 && (
              <button
                type="button"
                aria-expanded={allOpen}
                onClick={toggleAll}
                className="js-only pressable inline-flex min-h-11 items-center rounded-[4px] border border-edge bg-surface/60 px-4 text-sm font-semibold text-web-strong transition-colors hover:border-web-strong hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
              >
                {allOpen ? "Collapse earlier roles" : "Expand all roles"}
              </button>
            )}
          </div>
          <p className="mt-3 text-sm text-muted">Resume updated August 2026</p>
        </div>

        {/* Right dossier timeline */}
        <div className="space-y-10">
          {employers.map((employer) => {
            const latest = employer.roles[0];
            const earliest = employer.roles[employer.roles.length - 1];
            const featured = latest === experience[0] ? latest : undefined;
            const previous = employer.roles.filter((role) => role !== featured);
            return (
              <div key={`${employer.company}-${latest.start}`}>
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-edge pb-4">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                    {employer.company}
                  </h3>
                  <div className="tabular-meta flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                    <span>
                      {earliest.start} – {latest.end}
                    </span>
                    {latest.location && <span>{latest.location}</span>}
                  </div>
                </div>
                <div className="relative border-l-2 border-edge pl-5 sm:pl-7">
                  {featured && (
                    <div
                      className="comic-panel relative rounded-[4px] border-2 border-panel-border bg-surface p-5 ring-1 ring-inset ring-white/10 sm:p-7"
                      style={{ boxShadow: "var(--shadow-panel-crimson)" }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-7 size-3 rounded-full border-2 border-canvas bg-spidey sm:-left-[37px]"
                      />
                      <RoleHeading
                        role={featured}
                        companyLocation={latest.location}
                      />
                      <RoleDetails role={featured} />
                    </div>
                  )}
                  <div className="mt-5 space-y-3">
                    {previous.map((role) => {
                      const key = `${role.title}-${role.start}`;
                      const isOpen = openKeys.has(key);
                      return (
                        <details
                          key={key}
                          open={isOpen}
                          onToggle={(e) =>
                            handleToggle(key, role.focus, e.currentTarget.open)
                          }
                          className="career-details relative rounded-[4px] border border-edge bg-surface/55 px-5 py-4 transition-colors hover:border-panel-border"
                        >
                          <summary className="flex min-h-11 cursor-pointer items-center gap-4 rounded-[4px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verse-cyan">
                            <span
                              aria-hidden="true"
                              className="absolute -left-[27px] top-6 size-2.5 rounded-full border-2 border-canvas bg-web-strong sm:-left-[35px]"
                            />
                            <RoleHeading
                              role={role}
                              companyLocation={latest.location}
                              showStackPreview
                            />
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 20 20"
                              className="career-toggle h-5 w-5 shrink-0 text-web-strong motion-safe:transition-transform motion-safe:duration-200"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 7.5l5 5 5-5" />
                            </svg>
                          </summary>
                          <RoleDetails role={role} showStack={false} />
                        </details>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
