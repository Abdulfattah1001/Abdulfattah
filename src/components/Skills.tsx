import Section from "./Section";
import { skillGroups, type SkillGroupKind } from "@/data/resume";

const kindBadge: Record<SkillGroupKind, { text: string; className: string } | null> = {
  practical: null,
  exploration: {
    text: "Study & exploration",
    className: "border-line text-ink-faint",
  },
  interest: {
    text: "Interest",
    className: "border-line text-ink-faint",
  },
};

export default function Skills() {
  return (
    <Section
      id="skills"
      label="02 / Capabilities"
      title="Technical Skills"
      intro="Grouped by engineering domain. Practical groups reflect hands-on and production work; study and interest areas are labelled honestly as such."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group) => {
          const badge = kindBadge[group.kind];
          return (
            <div key={group.title} className="card p-5">
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-ink">{group.title}</h3>
                {badge && (
                  <span
                    className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider ${badge.className}`}
                  >
                    {badge.text}
                  </span>
                )}
              </div>
              {group.note && (
                <p className="mb-3 text-xs text-ink-faint">{group.note}</p>
              )}
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
