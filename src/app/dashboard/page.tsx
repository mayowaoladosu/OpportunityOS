import Link from "next/link";
import { OpportunityCard } from "@/components/opportunity-card";
import { SiteHeader } from "@/components/site-header";
import { getViewerWorkspace } from "@/lib/viewer-workspace";

export default async function DashboardPage() {
  const workspace = await getViewerWorkspace();
  const pipelineQueue =
    workspace.savedOpportunities.length > 0
      ? workspace.savedOpportunities.slice(0, 3)
      : workspace.recommendedNow;

  return (
    <div className="min-h-screen pb-16">
      <SiteHeader currentPath="/dashboard" />
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:px-8 lg:px-10">
        <section className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
              Mission control
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
              {workspace.displayName}&apos;s workspace for discovery, deadlines,
              and execution quality.
            </h1>
            <p className="mt-4 text-base leading-7 text-[var(--muted)]">
              The dashboard is now driven by the official catalog, your saved
              queue, your application stages, and your recent coach runs.
            </p>
          </div>
          <div className="rounded-[28px] border border-[var(--line)] bg-white/82 px-5 py-4 shadow-[var(--card-shadow)]">
            <p className="text-sm text-[var(--muted)]">Workspace focus</p>
            <p className="mt-2 text-xl font-semibold text-[var(--foreground)]">
              {workspace.applicationCount > 0
                ? "Move the strongest active opportunities toward submission."
                : "Build a shortlist, save the right targets, then start tracking."}
            </p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {workspace.urgentCount} live deadlines in the catalog are within
              immediate striking distance.
            </p>
          </div>
        </section>

        {!workspace.storageConnected ? (
          <section className="rounded-[30px] border border-[rgba(255,140,66,0.24)] bg-[rgba(255,240,227,0.9)] px-5 py-4 text-sm leading-7 text-[rgb(111,67,20)] shadow-[var(--card-shadow)]">
            Workspace browsing is live, but persistence is currently unavailable.
            Add a valid <code>DATABASE_URL</code> to keep saves, tracker moves,
            and coach history in Neon.
          </section>
        ) : null}

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          <DashboardMetric
            label="Live catalog"
            value={String(workspace.catalogCount)}
            note="Official opportunities currently indexed."
          />
          <DashboardMetric
            label="Open now"
            value={String(workspace.openCount)}
            note="Applications or calls currently active."
          />
          <DashboardMetric
            label="Urgent"
            value={String(workspace.urgentCount)}
            note="Deadlines close within the next ten days."
          />
          <DashboardMetric
            label="Saved"
            value={String(workspace.savedCount)}
            note="Opportunities you have pinned to the workspace."
          />
          <DashboardMetric
            label="Tracked"
            value={String(workspace.applicationCount)}
            note="Applications currently moving through the pipeline."
          />
          <DashboardMetric
            label="Sources"
            value={String(workspace.sourceCount)}
            note="Official ecosystems covered in the catalog."
          />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-[var(--line)] bg-[rgba(17,21,31,0.96)] p-6 text-white shadow-[var(--card-shadow)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/55">
                  Priority queue
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold">
                  What deserves attention right now
                </h2>
              </div>
              <Link
                href="/opportunities"
                prefetch={false}
                className="rounded-full border border-white/12 px-4 py-2 text-sm font-semibold text-white"
              >
                Open explorer
              </Link>
            </div>
            <div className="mt-6 grid gap-4">
              {pipelineQueue.map((opportunity) => (
                <div
                  key={opportunity.id}
                  className="rounded-[24px] border border-white/10 bg-white/6 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-white">
                        {opportunity.title}
                      </p>
                      <p className="mt-1 text-sm text-white/70">
                        {opportunity.organization}
                      </p>
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/65">
                      {opportunity.deadlineLabel}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-white/72">
                    {opportunity.nextAction}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[32px] border border-[var(--line)] bg-white/84 p-6 shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                Pipeline snapshot
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {workspace.trackerColumns.map((column) => (
                  <div
                    key={column.status}
                    className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-semibold text-[var(--foreground)]">
                        {column.title}
                      </p>
                      <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                        {column.items.length}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {column.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[32px] border border-[var(--line)] bg-white/84 p-6 shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Recent coach runs
              </p>
              <div className="mt-5 space-y-4">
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
                        <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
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
                    No coach brief has been run in this workspace yet. Use the
                    coach to generate a ranked recommendation and it will appear
                    here.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[32px] border border-[var(--line)] bg-white/84 p-6 shadow-[var(--card-shadow)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                  Earliest deadlines
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold">
                  Stay ahead of the calendar
                </h2>
              </div>
              <Link href="/tracker" className="text-sm font-semibold text-[var(--brand)]">
                View tracker
              </Link>
            </div>
            <div className="mt-5 space-y-4">
              {workspace.upcomingDeadlines.map((opportunity) => (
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

          <div className="grid gap-6">
            <div className="rounded-[32px] border border-[var(--line)] bg-white/84 p-6 shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                Saved pipeline
              </p>
              <div className="mt-4 grid gap-4">
                {(workspace.savedOpportunities.length > 0
                  ? workspace.savedOpportunities.slice(0, 2)
                  : workspace.recommendedNow.slice(0, 2)
                ).map((opportunity) => (
                  <OpportunityCard
                    key={opportunity.id}
                    opportunity={opportunity}
                    compact
                    saved={workspace.savedOpportunityIds.includes(opportunity.id)}
                    applicationStatus={
                      workspace.applicationStatusByOpportunity[opportunity.id]
                    }
                  />
                ))}
              </div>
            </div>
            <div className="rounded-[32px] border border-[var(--line)] bg-white/84 p-6 shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Catalog coverage
              </p>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-4">
                  <p className="font-semibold text-[var(--foreground)]">
                    Opportunity types
                  </p>
                  <div className="mt-4 space-y-3">
                    {workspace.typeBreakdown.map((entry) => (
                      <div
                        key={entry.label}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-[var(--muted)]">{entry.label}</span>
                        <span className="font-semibold text-[var(--foreground)]">
                          {entry.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-4">
                  <p className="font-semibold text-[var(--foreground)]">Sources</p>
                  <div className="mt-4 space-y-3">
                    {workspace.sourceBreakdown.slice(0, 4).map((entry) => (
                      <div
                        key={entry.label}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-[var(--muted)]">{entry.label}</span>
                        <span className="font-semibold text-[var(--foreground)]">
                          {entry.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function DashboardMetric({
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
