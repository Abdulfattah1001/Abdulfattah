import { GraduationCap, Award } from "lucide-react";
import Section from "./Section";
import { education, certifications } from "@/data/resume";

export default function Education() {
  return (
    <Section id="education" label="05 / Foundation" title="Education & Certifications">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-4">
          {education.map((e) => (
            <article key={e.institution} className="card p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-surface-2 text-accent">
                  <GraduationCap className="h-[1.1rem] w-[1.1rem]" aria-hidden />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">{e.credential}</h3>
                  <p className="text-sm text-ink-muted">{e.institution}</p>
                  <p className="mt-0.5 font-mono text-xs text-ink-faint">{e.period}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{e.details}</p>
            </article>
          ))}
        </div>

        <aside className="card p-6">
          <div className="mb-4 flex items-center gap-2">
            <Award className="h-4 w-4 text-accent" aria-hidden />
            <h3 className="section-label">Certifications</h3>
          </div>
          <ul className="flex flex-col gap-3">
            {certifications.map((c) => (
              <li key={c} className="flex gap-3 text-sm leading-relaxed text-ink/90">
                <span
                  className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                  aria-hidden
                />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
