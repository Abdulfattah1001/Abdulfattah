import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import ResumeActions from "./ResumeActions";
import NavLinks, { type NavSection } from "./NavLinks";
import { profile } from "@/data/resume";

const sections: NavSection[] = [
  { id: "summary", label: "Summary" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const initials = profile.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line/80 bg-canvas/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link
          href="#top"
          className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-ink"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface-2 text-[0.7rem] text-accent">
            {initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <NavLinks sections={sections} />

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ResumeActions compact />
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
