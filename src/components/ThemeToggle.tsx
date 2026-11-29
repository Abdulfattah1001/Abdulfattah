"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsLight(document.documentElement.classList.contains("light"));
  }, []);

  function toggle() {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
    document.documentElement.style.colorScheme = next ? "light" : "dark";
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        mounted ? (isLight ? "Switch to dark mode" : "Switch to light mode") : "Toggle color theme"
      }
      aria-pressed={mounted ? isLight : undefined}
      className="no-print inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface-2/60 text-ink-muted transition-colors hover:text-ink"
    >
      {mounted && isLight ? (
        <Sun className="h-[1.05rem] w-[1.05rem]" aria-hidden />
      ) : (
        <Moon className="h-[1.05rem] w-[1.05rem]" aria-hidden />
      )}
    </button>
  );
}
