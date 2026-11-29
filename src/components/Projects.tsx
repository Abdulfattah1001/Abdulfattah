import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { projects, type Project } from "@/data/resume";

function ProjectLinks({ project }: { project: Project }) {
  if (!project.links?.length) return null;
  return (
    <div className="mt-4 flex flex-wrap gap-3">
      {project.links.map((l) =>
        l.placeholder ? (
          <span
            key={l.label}
            title="Replace with the real URL in src/data/resume.ts"
            className="inline-flex items-center gap-1 font-mono text-xs text-ink-faint"
          >
            {l.label}: {l.href}
          </span>
        ) : (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:underline"
          >
            {l.label}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        )
      )}
    </div>
  );
}

function Stack({ stack }: { stack: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5">
      {stack.map((s) => (
        <li key={s} className="chip">
          {s}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="card relative overflow-hidden p-6 sm:p-8">
      <div
        aria-hidden
        className="no-print pointer-events-none absolute right-0 top-0 h-40 w-40 opacity-50"
        style={{
          background:
            "radial-gradient(12rem 12rem at 100% 0%, rgb(var(--accent) / 0.12), transparent 70%)",
        }}
      />
      <div className="flex items-center gap-2">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
          Flagship
        </span>
        <span className="h-px w-8 bg-accent/50" aria-hidden />
      </div>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
        {project.name}
      </h3>
      <p className="mt-1 text-sm font-medium text-ink-muted">{project.tagline}</p>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/90">
        {project.description}
      </p>

      <div className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
        {project.highlights.map((h, i) => (
          <div key={i} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
            <span
              className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-accent"
              aria-hidden
            />
            <span>{h}</span>
          </div>
        ))}
      </div>

      <Stack stack={project.stack} />
      <ProjectLinks project={project} />
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card flex flex-col p-6">
      <h3 className="text-lg font-semibold text-ink">{project.name}</h3>
      <p className="mt-0.5 text-sm font-medium text-ink-muted">{project.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-ink/90">{project.description}</p>

      {project.highlights.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
              <span
                className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                aria-hidden
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto">
        <Stack stack={project.stack} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      label="04 / Work"
      title="Selected Projects"
      intro="Engineering projects chosen to show systems depth — from protocol-level communication infrastructure to storage, search and offline-first systems."
    >
      <div className="flex flex-col gap-4">
        {featured.map((p) => (
          <FeaturedProject key={p.name} project={p} />
        ))}
        <div className="grid gap-4 md:grid-cols-2">
          {rest.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      </div>
    </Section>
  );
}
