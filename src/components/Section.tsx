import { ReactNode } from "react";

interface SectionProps {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  intro?: string;
}

export default function Section({ id, label, title, intro, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20 border-t border-line py-14 sm:py-16"
    >
      <div className="mb-8 flex flex-col gap-2">
        <span className="section-label" aria-hidden>
          {label}
        </span>
        <h2
          id={`${id}-title`}
          className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        >
          {title}
        </h2>
        {intro ? <p className="max-w-2xl text-sm text-ink-muted">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}
