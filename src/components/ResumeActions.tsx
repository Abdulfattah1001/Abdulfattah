"use client";

import { Download, Printer } from "lucide-react";

/**
 * Two complementary export paths:
 *  - "Download PDF" serves the pre-built, ATS-friendly /resume.pdf.
 *  - "Print" triggers the browser print dialog, which uses the
 *    print-specific CSS in globals.css (also exports to PDF cleanly).
 */
export default function ResumeActions({ compact = false }: { compact?: boolean }) {
  const base =
    "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors";
  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      <a
        href="/resume.pdf"
        download="Aminu-Fatai-Shina-Resume.pdf"
        className={`${base} bg-accent text-canvas hover:opacity-90`}
      >
        <Download className="h-4 w-4" aria-hidden />
        Download PDF
      </a>
      {!compact && (
        <button
          type="button"
          onClick={() => window.print()}
          className={`${base} border border-line bg-surface-2/60 text-ink hover:bg-surface-2`}
        >
          <Printer className="h-4 w-4" aria-hidden />
          Print
        </button>
      )}
    </div>
  );
}
