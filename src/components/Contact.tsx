import { Mail, Github, Linkedin, Globe, ArrowUpRight } from "lucide-react";
import Section from "./Section";
import ContactForm from "./ContactForm";
import { links, profile, type ProfileLink } from "@/data/resume";

const iconFor: Record<ProfileLink["kind"], typeof Mail> = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  website: Globe,
};

export default function Contact() {
  return (
    <Section
      id="contact"
      label="06 / Connect"
      title="Professional Links"
      intro={`${profile.availability}. The fastest way to reach me is email.`}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {links.map((l) => {
          const Icon = iconFor[l.kind];
          const external = l.kind !== "email";
          return (
            <a
              key={l.label}
              href={l.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="group card flex items-center gap-4 p-5 transition-colors hover:border-accent/50"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-surface-2 text-ink-muted transition-colors group-hover:text-accent">
                <Icon className="h-[1.15rem] w-[1.15rem]" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-ink">{l.label}</span>
                <span className="block truncate font-mono text-xs text-ink-muted">
                  {l.value}
                </span>
              </span>
              <ArrowUpRight
                className="ml-auto h-4 w-4 shrink-0 text-ink-faint transition-colors group-hover:text-accent"
                aria-hidden
              />
            </a>
          );
        })}
      </div>

      <div className="no-print mt-4">
        <ContactForm />
      </div>
    </Section>
  );
}
