import { CoachConsole } from "@/components/coach-console";
import { SiteHeader } from "@/components/site-header";
import { getViewerWorkspace } from "@/lib/viewer-workspace";

export default async function CoachPage() {
  const workspace = await getViewerWorkspace();

  return (
    <div className="min-h-screen pb-16">
      <SiteHeader currentPath="/coach" />
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:px-8 lg:px-10">
        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                AI coach
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                Turn a raw profile into a ranked shortlist, a gap analysis, and
                a next move that actually matters.
              </h1>
              <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                The coach works from the same real catalog the browse and
                tracker surfaces use, and its output is stored back into the
                workspace activity feed.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <CoachMetric
                label="Catalog"
                value={String(workspace.catalogCount)}
                note="Official opportunities available to rank against."
              />
              <CoachMetric
                label="Urgent"
                value={String(workspace.urgentCount)}
                note="Listings closing soon enough to require focus."
              />
              <CoachMetric
                label="Sources"
                value={String(workspace.sourceCount)}
                note="Networks currently covered in the catalog."
              />
            </div>

            <div className="rounded-[28px] border border-[var(--line)] bg-white/82 p-5 shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                Live queue
              </p>
              <div className="mt-4 space-y-3">
                {workspace.upcomingDeadlines.slice(0, 3).map((opportunity) => (
                  <div
                    key={opportunity.id}
                    className="rounded-[22px] border border-[var(--line)] bg-[var(--surface)] p-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-[var(--foreground)]">
                          {opportunity.title}
                        </p>
                        <p className="mt-1 text-sm text-[var(--muted)]">
                          {opportunity.organization}
                        </p>
                      </div>
                      <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                        {opportunity.deadlineLabel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-[var(--line)] bg-white/82 p-5 shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Recent brief history
              </p>
              <div className="mt-4 space-y-3">
                {workspace.recentCoachRuns.length > 0 ? (
                  workspace.recentCoachRuns.map((run) => (
                    <div
                      key={run.id}
                      className="rounded-[22px] border border-[var(--line)] bg-[var(--surface)] p-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-semibold text-[var(--foreground)]">
                          {run.title}
                        </p>
                        <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                          {run.mode}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[var(--muted)]">
                        {run.createdAt}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[22px] border border-[var(--line)] bg-[var(--surface)] p-4 text-sm leading-6 text-[var(--muted)]">
                    No coach analysis is saved yet. Run a brief and it will show
                    up here immediately.
                  </div>
                )}
              </div>
            </div>
          </div>

          <CoachConsole />
        </section>
      </main>
    </div>
  );
}

function CoachMetric({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-[28px] border border-[var(--line)] bg-white/82 p-5 shadow-[var(--card-shadow)]">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-3 font-display text-4xl font-semibold text-[var(--foreground)]">
        {value}
      </p>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{note}</p>
    </div>
  );
}
