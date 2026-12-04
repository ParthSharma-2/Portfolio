import { RESEARCH_CREDENTIALS, STACK_GROUPS } from "@/data/projects";

export function ResearchSection() {
  return (
    <>
      <section
        id="research"
        className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20"
      >
        <p className="tabular-metrics text-xs uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
          02 · Research &amp; Credentials
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-3xl">
          Publications, Competitions &amp; Education
        </h2>

        <div className="mt-8 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {RESEARCH_CREDENTIALS.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <div className="sm:col-span-3">
                <span className="tabular-metrics text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-secondary)]">
                  {item.category}
                </span>
              </div>
              <div className="sm:col-span-7">
                <h3 className="text-base font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-[1.55] text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </div>
              <div className="sm:col-span-2 sm:text-right">
                {item.metric && (
                  <span className="tabular-metrics text-sm font-medium text-[var(--accent-blue)]">
                    {item.metric}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="stack"
        className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16"
      >
        <p className="tabular-metrics text-xs uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
          03 · Technical Stack
        </p>
        <div className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.domain}
              className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <span className="text-sm font-medium text-[var(--ink-primary)] sm:col-span-3">
                {group.domain}
              </span>
              <span className="tabular-metrics text-xs leading-relaxed text-[var(--ink-secondary)] sm:col-span-9 sm:text-sm">
                {group.items}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
