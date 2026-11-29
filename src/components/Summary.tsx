import Section from "./Section";
import { profile } from "@/data/resume";

export default function Summary() {
  return (
    <Section id="summary" label="01 / Profile" title="Professional Summary">
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <p className="text-pretty text-lg leading-relaxed text-ink/90">
          {profile.summary}
        </p>
        <aside className="card p-5">
          <h3 className="section-label mb-3">Engineering philosophy</h3>
          <p className="text-sm leading-relaxed text-ink-muted">
            Build systems, not isolated applications. Understand software beneath its
            abstractions — from distributed services down to computer architecture — so
            that products are designed to interoperate within a shared ecosystem.
          </p>
          <div className="my-4 hairline" />
          <h3 className="section-label mb-2">Currently</h3>
          <p className="text-sm text-ink-muted">{profile.availability}.</p>
        </aside>
      </div>
    </Section>
  );
}
