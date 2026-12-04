"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

const EMAIL = "sparth332@gmail.com";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/ParthSharma-2" },
  { label: "Hugging Face", href: "https://huggingface.co/CodeSynth" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/parth-sharma-work/" },
];

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto max-w-5xl border-t border-[var(--border-hairline)] px-5 py-12 sm:px-8"
    >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <span className="tabular-metrics">{EMAIL}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[var(--accent-blue)]" strokeWidth={2} />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[var(--ink-secondary)]" strokeWidth={1.5} />
            )}
          </button>

          <a
            href="/Parth_Sharma_Master_AI_Systems.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-blue)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-blue-hover)]"
          >
            Resume (PDF)
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--ink-secondary)]">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink-primary)]"
            >
              {s.label}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
