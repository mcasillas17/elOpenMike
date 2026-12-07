import { Section } from "@/components/ui/Section";
import { skills } from "@/data/skills";

export function Skills() {
  return (
    <Section id="skills" title="Skills" className="border-t border-edge/60">
      <div className="divide-y divide-edge border-y border-edge">
        {skills.map((group, idx) => (
          <div
            key={group.label}
            className="grid gap-3 py-5 md:grid-cols-[15rem_1fr] md:items-baseline md:gap-8"
          >
            <h3 className="flex items-center gap-3 font-display text-base font-extrabold tracking-tight text-ink">
              <span
                aria-hidden="true"
                className={`size-2 shrink-0 ${
                  idx % 2 === 0 ? "bg-spidey-strong" : "bg-web-strong"
                }`}
              />
              {group.label}
            </h3>
            <ul className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-relaxed text-muted sm:text-base">
              {group.items.map((item, i) => (
                <li key={item} className="inline-flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-edge">
                      /
                    </span>
                  )}
                  <span className="text-ink/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
