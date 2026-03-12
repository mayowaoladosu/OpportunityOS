import Link from "next/link";
import {
  removeApplicationRecordAction,
  setApplicationStatusAction,
} from "@/app/actions/workspace";
import type { ApplicationStatus } from "@/db/schema";
import { SiteHeader } from "@/components/site-header";
import { getViewerWorkspace } from "@/lib/viewer-workspace";

const statusActions: Record<
  ApplicationStatus,
  Array<{ label: string; value: ApplicationStatus }>
> = {
  research: [{ label: "Move to applying", value: "applying" }],
  applying: [{ label: "Move to reviewing", value: "reviewing" }],
  reviewing: [{ label: "Move to waiting", value: "waiting" }],
  waiting: [],
};

export default async function TrackerPage() {
  const workspace = await getViewerWorkspace();

  return (
    <div className="min-h-screen pb-16">
      <SiteHeader currentPath="/tracker" />
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:px-8 lg:px-10">
        <section className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
            Pipeline tracker
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Discovery matters, but the real signal shows up when the workflow
            survives into application execution.
          </h1>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">
            Move opportunities through research, active drafting, final review,
            and waiting without losing the official context that justified the
            decision in the first place.
          </p>
        </section>

        {workspace.applicationCount === 0 ? (
          <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[32px] border border-[var(--line)] bg-white/84 p-6 shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                Tracker is clear
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold">
                Nothing is in motion yet
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                Save strong targets from the explorer, then move the best ones
                into the tracker once they are worth active effort.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/opportunities"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-5 py-3 text-sm font-semibold text-white"
                >
                  Explore catalog
                </Link>
                <Link
                  href="/coach"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white px-5 py-3 text-sm font-semibold text-[var(--foreground)]"
                >
                  Run coach
                </Link>
              </div>
            </div>
            <div className="grid gap-4">
              {workspace.recommendedNow.map((opportunity) => (
                <div
                  key={opportunity.id}
                  className="rounded-[28px] border border-[var(--line)] bg-white/84 p-5 shadow-[var(--card-shadow)]"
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
                    <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                      {opportunity.deadlineLabel}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                    {opportunity.nextAction}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="grid gap-5 xl:grid-cols-4">
            {workspace.trackerColumns.map((column) => (
              <div
                key={column.status}
                className="rounded-[30px] border border-[var(--line)] bg-white/84 p-5 shadow-[var(--card-shadow)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-2xl font-semibold text-[var(--foreground)]">
                      {column.title}
                    </p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{column.note}</p>
                  </div>
                  <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                    {column.items.length}
                  </span>
                </div>
                <div className="mt-5 space-y-4">
                  {column.items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[var(--foreground)]">
                            {item.opportunity.title}
                          </p>
                          <p className="mt-1 text-sm text-[var(--muted)]">
                            {item.opportunity.organization}
                          </p>
                        </div>
                        <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
                          {item.urgency}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                        {item.nextStep}
                      </p>
                      <div className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                        {item.deadlineCountdown}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {statusActions[item.status].map((action) => (
                          <form key={action.value} action={setApplicationStatusAction}>
                            <input
                              type="hidden"
                              name="opportunityId"
                              value={item.opportunityId}
                            />
                            <input type="hidden" name="status" value={action.value} />
                            <button
                              type="submit"
                              disabled={!workspace.storageConnected}
                              className="rounded-full border border-[var(--line)] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground)] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {action.label}
                            </button>
                          </form>
                        ))}
                        <Link
                          href={item.opportunity.applyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-[var(--line)] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground)]"
                        >
                          Source
                        </Link>
                        <form action={removeApplicationRecordAction}>
                          <input
                            type="hidden"
                            name="opportunityId"
                            value={item.opportunityId}
                          />
                          <button
                            type="submit"
                            disabled={!workspace.storageConnected}
                            className="rounded-full border border-[rgba(184,43,19,0.22)] bg-[rgba(255,237,232,0.82)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[rgb(140,39,21)] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Remove
                          </button>
                        </form>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
