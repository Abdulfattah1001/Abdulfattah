import { MapPin, ArrowUpRight } from "lucide-react";
import { profile, links } from "@/data/resume";
import ResumeActions from "./ResumeActions";

export default function Hero() {
  const github = links.find((l) => l.kind === "github");
  const linkedin = links.find((l) => l.kind === "linkedin");
  const site = links.find((l) => l.kind === "website");

  return (
    <section id="top" className="relative overflow-hidden">
      {/* restrained ambient backdrop */}
      <div
        aria-hidden
        className="no-print pointer-events-none absolute inset-0 -z-10 opacity-[0.6]"
        style={{
          background:
            "radial-gradient(60rem 30rem at 15% -10%, rgb(var(--accent) / 0.10), transparent 60%)",
        }}
      />
      <div className="pb-6 pt-16 sm:pt-24">
        <div className="animate-fade-up">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface-2/50 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            <span className="font-mono text-xs text-ink-muted">
              Founder, {profile.founderOf}
            </span>
          </div>

          <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-ink-muted sm:text-xl">
            {profile.titles.map((t, i) => (
              <span key={t} className="flex items-center gap-3">
                {i > 0 && <span className="text-ink-faint" aria-hidden>·</span>}
                <span>{t}</span>
              </span>
            ))}
          </p>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink-muted">
            {profile.statement}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-ink-faint" aria-hidden />
              {profile.location}
            </span>
            {site && (
              <a
                className="inline-flex items-center gap-1 text-ink transition-colors hover:text-accent"
                href={site.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {site.value}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            )}
            {github && (
              <a
                className="inline-flex items-center gap-1 text-ink transition-colors hover:text-accent"
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            )}
            {linkedin && (
              <a
                className="inline-flex items-center gap-1 text-ink transition-colors hover:text-accent"
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            )}
          </div>

          <div className="mt-9">
            <ResumeActions />
          </div>

          {/* Role targeting — quiet, recruiter-facing */}
          <div className="mt-10 flex flex-wrap gap-2">
            {profile.roleTargets.map((r) => (
              <span key={r} className="chip">
                {r}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
