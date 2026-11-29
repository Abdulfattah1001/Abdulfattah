import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <Section id="experience" label="03 / Experience" title="Professional Experience">
      <div className="flex flex-col gap-4">
        {experience.map((job) => (
          <article key={`${job.org}-${job.role}`} className="card p-6 sm:p-7">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold text-ink">
                {job.role}
                <span className="text-ink-faint"> · </span>
                {job.url ? (
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-accent transition-colors hover:underline"
                  >
                    {job.org}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                ) : (
                  <span className="text-ink">{job.org}</span>
                )}
              </h3>
              <p className="shrink-0 font-mono text-xs text-ink-muted">
                {job.location} · {job.period}
              </p>
            </div>

            {job.summary && (
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
                {job.summary}
              </p>
            )}

            <ul className="mt-4 flex flex-col gap-2.5">
              {job.highlights.map((h, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink/90">
                  <span
                    className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
