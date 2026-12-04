"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/projects";
import { useTheme } from "./ThemeProvider";
import { useLenis } from "./SmoothScroll";
import { ZoomableDiagram } from "./ZoomableDiagram";

const SPRING = { type: "spring" as const, stiffness: 260, damping: 28, mass: 0.8 };

interface CaseStudyDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const { theme } = useTheme();
  const lenis = useLenis();

  useEffect(() => {
    if (!project) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [project, onClose, lenis]);

  const archSrc = project
    ? theme === "dark"
      ? project.archDark
      : project.archLight
    : "";

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/35 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={SPRING}
            className="fixed inset-y-0 right-0 z-10 flex h-dvh w-full max-w-3xl flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-canvas)] shadow-2xl"
          >
            <div className="liquid-glass shrink-0 z-20 flex items-center justify-between border-b border-[var(--border-hairline)] px-6 py-4 sm:px-8">
              <div>
                <p className="tabular-metrics text-[11px] uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                  {project.shortTag}
                </p>
                <h2
                  id="drawer-title"
                  className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 sm:px-8"
            >
              <div className="flex flex-col gap-10">
                {/* Metrics Row */}
                <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="flex flex-col gap-1">
                      <span className="tabular-metrics text-lg font-medium text-[var(--ink-primary)]">
                        {m.value}
                      </span>
                      <span className="text-xs text-[var(--ink-secondary)]">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Bar */}
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-blue)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-blue-hover)]"
                    >
                      Launch Live App
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    View GitHub Repository
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--ink-secondary)]"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>

                {/* Problem */}
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                    Engineering Problem
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--ink-primary)]">
                    {project.problem}
                  </p>
                </section>

                {/* Architecture Diagram (Hover Zoom + Fullscreen Lightbox) */}
                <section>
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                      System Architecture
                    </h3>
                    <span className="tabular-metrics text-[11px] text-[var(--ink-secondary)]">
                      1600 × 900 · {theme === "dark" ? "Dark" : "Light"}
                    </span>
                  </div>
                  <div className="mt-3">
                    <ZoomableDiagram
                      src={archSrc}
                      alt={`${project.title} system architecture diagram`}
                      width={1600}
                      height={900}
                    />
                  </div>
                </section>

                {/* Live App Capture for FinSight AI */}
                {project.liveScreenshot && (
                  <section>
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                        Production Interface (finsightai.space)
                      </h3>
                      <span className="tabular-metrics text-[11px] text-[var(--ink-secondary)]">
                        1440 × 900
                      </span>
                    </div>
                    <div className="mt-3 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                      <Image
                        src={project.liveScreenshot}
                        alt={`${project.title} live production interface`}
                        width={1440}
                        height={900}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </section>
                )}

                {/* Key Engineering Trade-offs */}
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                    Key Engineering Trade-offs
                  </h3>
                  <div className="mt-3 divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                    {project.tradeoffs.map((item) => (
                      <div key={item.decision} className="p-4 sm:p-5">
                        <p className="text-sm font-semibold text-[var(--ink-primary)]">
                          {item.decision}
                        </p>
                        <p className="mt-1.5 text-sm leading-[1.55] text-[var(--ink-secondary)]">
                          {item.rationale}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Verified Results */}
                <section>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                    Verified Results
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.results.map((res) => (
                      <li
                        key={res}
                        className="flex items-start gap-2.5 text-sm leading-[1.55] text-[var(--ink-primary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-blue)]"
                        />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Core Stack */}
                <section className="pb-4">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                    Core Stack
                  </h3>
                  <p className="tabular-metrics mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {project.stack.join(" · ")}
                  </p>
                </section>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
