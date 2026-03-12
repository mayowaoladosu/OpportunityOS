import Link from "next/link";
import {
  setApplicationStatusAction,
  toggleSavedOpportunityAction,
} from "@/app/actions/workspace";
import type { ApplicationStatus } from "@/db/schema";
import {
  getDeadlineCountdown,
  getOpportunityUrgency,
  type CatalogOpportunity,
} from "@/lib/opportunity-catalog";

type OpportunityCardProps = {
  opportunity: CatalogOpportunity;
  saved?: boolean;
  applicationStatus?: ApplicationStatus;
  compact?: boolean;
  enableActions?: boolean;
  storageConnected?: boolean;
};

export function OpportunityCard({
  opportunity,
  saved = false,
  applicationStatus,
  compact = false,
  enableActions = false,
  storageConnected = true,
}: OpportunityCardProps) {
  const urgency = getOpportunityUrgency(opportunity);
  const deadlineCountdown = getDeadlineCountdown(opportunity);

  return (
    <article className="rounded-[30px] border border-[var(--line)] bg-white/86 p-5 shadow-[var(--card-shadow)]">
      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                {opportunity.type}
              </span>
              <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                {opportunity.stage}
              </span>
              {applicationStatus ? (
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  {applicationStatus}
                </span>
              ) : null}
            </div>
            <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-[var(--foreground)]">
              {opportunity.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {opportunity.organization} | {opportunity.location}
            </p>
          </div>
          <div className="min-w-[120px] rounded-[22px] bg-[var(--surface)] px-4 py-3 text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Urgency
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">
              {urgency}
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">{deadlineCountdown}</p>
          </div>
        </div>

        <p className="text-sm leading-7 text-[var(--muted)]">{opportunity.summary}</p>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[20px] bg-[var(--surface)] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Deadline
            </p>
            <p className="mt-2 font-semibold text-[var(--foreground)]">
              {opportunity.deadlineLabel}
            </p>
          </div>
          <div className="rounded-[20px] bg-[var(--surface)] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Reward
            </p>
            <p className="mt-2 font-semibold text-[var(--foreground)]">
              {opportunity.reward}
            </p>
          </div>
          <div className="rounded-[20px] bg-[var(--surface)] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Format
            </p>
            <p className="mt-2 font-semibold text-[var(--foreground)]">
              {opportunity.workMode}
            </p>
          </div>
        </div>

        {!compact ? (
          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[22px] border border-[var(--line)] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                Eligibility
              </p>
              <p className="mt-3 text-sm leading-6 text-[var(--foreground)]">
                {opportunity.eligibility}
              </p>
            </div>
            <div className="rounded-[22px] border border-[var(--line)] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                Best next move
              </p>
              <p className="mt-3 text-sm leading-6 text-[var(--foreground)]">
                {opportunity.nextAction}
              </p>
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2">
          {opportunity.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--line)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Verified {opportunity.verifiedAt} via {opportunity.sourceName}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={opportunity.applyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-semibold text-[var(--foreground)]"
            >
              Official source
            </Link>
            {enableActions ? (
              <>
                <form action={toggleSavedOpportunityAction}>
                  <input type="hidden" name="opportunityId" value={opportunity.id} />
                  <button
                    type="submit"
                    disabled={!storageConnected}
                    className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saved ? "Saved" : "Save"}
                  </button>
                </form>
                {applicationStatus ? (
                  <Link
                    href="/tracker"
                    className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-white"
                  >
                    Open tracker
                  </Link>
                ) : (
                  <form action={setApplicationStatusAction}>
                    <input
                      type="hidden"
                      name="opportunityId"
                      value={opportunity.id}
                    />
                    <input type="hidden" name="status" value="research" />
                    <button
                      type="submit"
                      disabled={!storageConnected}
                      className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Track application
                    </button>
                  </form>
                )}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
