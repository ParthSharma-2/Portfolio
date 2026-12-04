"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#research", label: "Research" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export function FloatingNav() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary"
        className="liquid-glass pointer-events-auto mx-auto flex max-w-5xl items-center justify-between rounded-full px-4 py-2 sm:px-5"
      >
        <a
          href="#top"
          className="text-sm font-semibold tracking-[-0.02em] text-[var(--ink-primary)] transition-opacity hover:opacity-75"
        >
          Parth Sharma
        </a>

        <div className="flex items-center gap-1 sm:gap-5">
          <ul className="hidden sm:flex items-center gap-5 text-[13px] font-medium text-[var(--ink-secondary)]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-[var(--ink-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to Light Mode"
                : "Switch to Dark Mode"
            }
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--ink-primary)]"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>

          <a
            href="/Parth_Sharma_Master_AI_Systems.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[var(--accent-blue)] px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-[var(--accent-blue-hover)]"
          >
            Resume (PDF)
          </a>
        </div>
      </nav>
    </header>
  );
}
