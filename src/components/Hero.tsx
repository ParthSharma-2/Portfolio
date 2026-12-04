"use client";

import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROOF_STRIP } from "@/data/projects";

const SPRING = { type: "spring" as const, stiffness: 260, damping: 28, mass: 0.8 };

const EXTERNAL_LINKS = [
  { label: "GitHub", href: "https://github.com/ParthSharma-2" },
  { label: "Hugging Face", href: "https://huggingface.co/CodeSynth" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/parth-sharma-work/" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[82vh] max-w-5xl flex-col justify-center px-5 pt-28 pb-16 sm:px-8 sm:pt-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING}
        className="max-w-3xl"
      >
        <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--ink-primary)]">
          Parth Sharma
        </h1>
        <p className="mt-5 text-[clamp(1.125rem,2vw,1.4rem)] font-normal leading-[1.45] tracking-[-0.015em] text-[var(--ink-secondary)]">
          Machine Learning &amp; Applied AI Engineer building low-latency
          inference, voice, and multi-agent systems.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING, delay: 0.06 }}
        className="mt-10 grid grid-cols-1 gap-4 border-y border-[var(--border-hairline)] py-5 sm:grid-cols-3 sm:gap-8"
      >
        {PROOF_STRIP.map((item) => (
          <div key={item.label} className="flex flex-col gap-1">
            <span className="tabular-metrics text-lg font-medium tracking-[-0.02em] text-[var(--ink-primary)] sm:text-xl">
              {item.value}
            </span>
            <span className="text-xs font-normal tracking-wide text-[var(--ink-secondary)]">
              {item.label}
            </span>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING, delay: 0.12 }}
        className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
      >
        <a
          href="#work"
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-blue)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-blue-hover)]"
        >
          Selected Work
          <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
        </a>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {EXTERNAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              {link.label}
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[var(--ink-secondary)]"
                strokeWidth={1.5}
              />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
