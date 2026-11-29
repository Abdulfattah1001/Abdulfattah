# Aminu Fatai Shina — Engineering Resume & Portfolio

A premium, dark-first engineering resume website built with **Next.js (App Router) + TypeScript + Tailwind CSS**. Production-ready, statically rendered, self-hosted fonts (no external requests), with a downloadable ATS-friendly PDF and clean print/export.

Central message: _"I don't just build applications. I understand the systems, architectures, and infrastructure that make them possible."_

---

## Tech stack

- **Next.js 15** (App Router, React 19) — statically prerendered
- **TypeScript**
- **Tailwind CSS 3.4** with CSS-variable design tokens (dark + light themes)
- **lucide-react** icons
- **next/font/local** — Inter + JetBrains Mono, self-hosted (`src/app/fonts/`), zero external font fetches
- JSON-LD `Person` structured data, Open Graph metadata, accessible semantics, skip link, print CSS

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build and run production:

```bash
npm run build
npm run start
```

The build is fully static — it also works with `next export`-style hosting and deploys to **Vercel** with zero config (push to GitHub → import → deploy).

## Where the content lives

**All resume content is in one file: [`src/data/resume.ts`](src/data/resume.ts).**
Edit that file and the whole site + layout updates. No content is hard-coded in components.

Anything written in `[square brackets]` is a **placeholder** to replace:

| Placeholder | Location in `resume.ts` | What to add |
|---|---|---|
| `[Start date] – Present` | `experience[0].period` | The year/month you founded Omnyrex |
| HNG DevOps specifics | `experience[1].highlights` | Concrete tooling/deliverables (CI/CD, containers, cloud) if you want them listed |
| `[Play Store URL]` (Omnyrex Commerce) | `projects` → Omnyrex Commerce `links` | The real Google Play listing URL |
| Diaspora description + highlights + `[Play Store URL]` | `projects` → Diaspora | A 1–2 sentence description, key engineering highlights, and the Play Store URL |
| `Expected 2028` | `education[0].period` | Confirm/adjust your expected graduation |

Everything else (name, titles, summary, skills, Omnyrex Messaging, Stream, Sulex, storage engine, search engine, education, certifications, links) is filled from real details and needs no placeholder.

> **Accuracy note:** skill groups are labelled by kind — `practical` groups reflect hands-on/production work, while **Systems, Hardware & Low-Level** and **Areas of Active Interest** are explicitly marked as study/exploration, so nothing overstates production experience.

## The downloadable PDF

There are two export paths:

1. **Download PDF** button → serves the pre-built, ATS-friendly `public/resume.pdf` (selectable text, single column, parses cleanly in applicant tracking systems). Filename on download: `Aminu-Fatai-Shina-Resume.pdf`.
2. **Print** button (and <kbd>Ctrl/Cmd</kbd>+<kbd>P</kbd>) → uses the print-specific CSS to export a clean copy straight from the live page, so it's always in sync with on-screen content.

If you edit `resume.ts`, regenerate the static PDF so it matches. Either:
- click **Print → Save as PDF** and replace `public/resume.pdf`, or
- run the included generator (optional, needs Python): `pip install reportlab && python scripts/generate_pdf.py`
  (the generator keeps its own copy of the text — update it if you want the static PDF to track `resume.ts` exactly).

## Project structure

```
src/
  app/
    layout.tsx        # metadata, SEO, JSON-LD, fonts, theme no-flash script
    page.tsx          # section composition
    globals.css       # design tokens, dark/light themes, print CSS
    icon.svg          # favicon monogram
    fonts/            # self-hosted Inter + JetBrains Mono (woff2)
  components/          # Hero, Summary, Skills, Experience, Projects, Education, Contact, Nav, ...
  data/
    resume.ts         # <-- single source of truth for all content
public/
  resume.pdf          # pre-built ATS resume
scripts/
  generate_pdf.py     # optional ATS PDF generator (reportlab)
```

## Theming

Dark is the default. The toggle switches to an elegant light mode and persists the choice in `localStorage`; an inline script in `layout.tsx` applies the stored theme before paint to avoid any flash. Colors are driven by CSS variables in `globals.css` — change the `:root` / `:root.light` tokens to retune the palette.
