import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile, links } from "@/data/resume";
import "./globals.css";

// Self-hosted variable fonts — no external requests at build or runtime.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
  fallback: ["system-ui", "sans-serif"],
});

const jetbrains = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  display: "swap",
  weight: "100 800",
  fallback: ["ui-monospace", "monospace"],
});

const SITE_URL = "https://omnyrex.com";
const description =
  "Software Engineer and Systems Architect, founder of Omnyrex. Backend, real-time communication infrastructure (XMPP, Signal Protocol E2E), Android (Kotlin/Compose) and low-level systems engineering.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — Software Engineer & Systems Architect`,
    template: `%s — ${profile.name}`,
  },
  description,
  applicationName: `${profile.name} — Resume`,
  authors: [{ name: profile.name }],
  keywords: [
    "Software Engineer",
    "Systems Architect",
    "Backend Engineer",
    "Android Engineer",
    "Distributed Systems",
    "XMPP",
    "Signal Protocol",
    "Node.js",
    "Kotlin",
    "Jetpack Compose",
    "Omnyrex",
    profile.name,
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: `${profile.name} — Software Engineer & Systems Architect`,
    description,
    url: SITE_URL,
    siteName: `${profile.name}`,
  },
  twitter: {
    card: "summary",
    title: `${profile.name} — Software Engineer & Systems Architect`,
    description,
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Avoids a flash of the wrong theme before hydration.
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var isLight = stored === 'light';
    document.documentElement.classList.toggle('light', isLight);
    document.documentElement.style.colorScheme = isLight ? 'light' : 'dark';
  } catch (e) {}
})();
`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Engineer, Systems Architect",
  description,
  url: SITE_URL,
  email: "aminufattah6@gmail.com",
  sameAs: links
    .filter((l) => l.kind === "github" || l.kind === "linkedin" || l.kind === "website")
    .map((l) => l.href),
  knowsAbout: [
    "Software Architecture",
    "Distributed Systems",
    "XMPP",
    "End-to-end Encryption",
    "Android Engineering",
    "Backend Engineering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="no-print sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:border focus:border-line focus:bg-surface focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
