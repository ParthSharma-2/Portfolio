"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/projects";
import { CaseStudyDrawer } from "./CaseStudyDrawer";

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);

  return (
    <section
      id="work"
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="tabular-metrics text-xs uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
            01 · Selected Systems
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-3xl">
            Production ML &amp; Applied AI Architecture
          </h2>
        </div>
        <p className="text-sm text-[var(--ink-secondary)]">
          Select any system for architecture, trade-offs, and benchmarks.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <article
            key={project.id}
            className={`group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-strong)] ${
              index === 0 ? "md:col-span-2" : ""
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="tabular-metrics text-[11px] uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                    {project.shortTag}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-xl">
                    {project.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-blue)] transition-colors hover:border-[var(--accent-blue)]"
                >
                  Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>

              <p className="mt-3 text-sm leading-[1.6] text-[var(--ink-secondary)]">
                {project.summary}
              </p>
            </div>

            <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col">
                    <span className="tabular-metrics text-sm font-medium text-[var(--ink-primary)]">
                      {m.value}
                    </span>
                    <span className="text-[11px] text-[var(--ink-secondary)]">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="tabular-metrics mt-4 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                {project.stack.join(" · ")}
              </p>
            </div>
          </article>
        ))}
      </div>

      <CaseStudyDrawer
        project={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
