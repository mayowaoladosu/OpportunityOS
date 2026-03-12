import Link from "next/link";
import { getCatalogOpportunities } from "@/db/queries";
import { OpportunityCard } from "@/components/opportunity-card";
import { SiteHeader } from "@/components/site-header";
import {
  countDistinctSources,
  getDaysUntilDeadline,
  sortCatalogOpportunities,
  type CatalogOpportunity,
} from "@/lib/opportunity-catalog";

export default async function Home() {
  const catalog = await getCatalogOpportunities();
  const featuredOpportunities = sortCatalogOpportunities(
    catalog.filter((opportunity) => opportunity.stage === "open"),
  ).slice(0, 3);
  const urgentOpportunities = sortCatalogOpportunities(
    catalog.filter((opportunity) => {
      const daysUntilDeadline = getDaysUntilDeadline(opportunity);

      return (
        opportunity.stage === "open" &&
        daysUntilDeadline !== null &&
        daysUntilDeadline <= 21
      );
    }),
  ).slice(0, 4);
  const sourceBreakdown = buildBreakdown(catalog, (opportunity) => opportunity.sourceName).slice(
    0,
    4,
  );
  const typeBreakdown = buildBreakdown(catalog, (opportunity) => opportunity.type);
  const globalCount = catalog.filter((opportunity) =>
    opportunity.region.toLowerCase().includes("global"),
  ).length;

  return (
    <div className="min-h-screen pb-16">
      <SiteHeader currentPath="/" />
      <main className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-10 md:px-8 lg:px-10">
        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand)] shadow-[0_12px_40px_rgba(10,25,24,0.08)]">
              Real deadlines. Official sources. One operating system.
            </div>
            <div className="space-y-5">
              <h1 className="max-w-4xl font-display text-5xl leading-[1.02] tracking-tight text-balance md:text-6xl lg:text-7xl">
                Discover, qualify, and manage serious opportunities without
                running your life from scattered tabs.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[var(--muted)] md:text-xl">
                OpportunityOS turns official scholarships, fellowships,
                internships, and challenge programs into a usable workspace with
                clear deadlines, fit signals, and next actions.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-6 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                Create workspace
              </Link>
              <Link
                href="/opportunities"
                prefetch={false}
                className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white/80 px-6 py-3.5 text-sm font-semibold text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--foreground)]"
              >
                Explore opportunities
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-4">
              <MetricCard
                label="Official listings"
                value={String(catalog.length)}
                note="Curated from real programs and verified against official pages."
              />
              <MetricCard
                label="Open now"
                value={String(catalog.filter((opportunity) => opportunity.stage === "open").length)}
                note="Active opportunities with live application windows."
              />
              <MetricCard
                label="Urgent this month"
                value={String(urgentOpportunities.length)}
                note="Deadlines close soon enough that execution quality matters immediately."
              />
              <MetricCard
                label="Global reach"
                value={String(globalCount)}
                note="Listings open to global applicants or broad international pools."
              />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[36px] border border-[var(--line)] bg-[linear-gradient(180deg,#ffffff_0%,#f7fbf8_46%,#d8efe7_100%)] p-6 shadow-[var(--card-shadow)]">
            <div className="absolute inset-x-8 top-0 h-28 rounded-full bg-[rgba(18,115,106,0.14)] blur-3xl" />
            <div className="relative space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                    Live market view
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold">
                    What the platform is tracking right now
                  </h2>
                </div>
                <span className="rounded-full bg-[var(--foreground)] px-3 py-1 text-xs font-semibold text-white">
                  Updated from official sources
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] bg-[rgba(17,21,31,0.94)] p-5 text-white">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/60">
                    Source coverage
                  </p>
                  <p className="mt-3 text-4xl font-display font-semibold">
                    {countDistinctSources(catalog)}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    Source networks represented across the current catalog.
                  </p>
                </div>
                <div className="rounded-[28px] bg-[var(--accent-soft)] p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                    Coverage mix
                  </p>
                  <p className="mt-3 text-xl font-semibold">
                    {typeBreakdown.map((entry) => `${entry.count} ${entry.label}`).join(" | ")}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    The board spans internships, fellowships, scholarships, and
                    challenge programs.
                  </p>
                </div>
              </div>
              <div className="rounded-[28px] border border-[rgba(17,21,31,0.08)] bg-white/88 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    Earliest deadlines
                  </p>
                  <Link
                    href="/tracker"
                    prefetch={false}
                    className="text-sm font-semibold text-[var(--brand)]"
                  >
                    Open workspace
                  </Link>
                </div>
                <div className="mt-4 space-y-3">
                  {urgentOpportunities.map((opportunity) => (
                    <div
                      key={opportunity.id}
                      className="flex items-center justify-between rounded-[20px] border border-[var(--line)] px-4 py-3"
                    >
                      <div>
                        <p className="font-semibold">{opportunity.title}</p>
                        <p className="text-sm text-[var(--muted)]">
                          {opportunity.organization}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-[var(--brand)]">
                          {opportunity.deadlineLabel}
                        </p>
                        <p className="text-xs text-[var(--muted)]">
                          {opportunity.sourceName}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <ValueCard
            eyebrow="Explore"
            title="Discovery stays close to the source"
            description="Every listing keeps the official apply link, the verified window, and the actual eligibility summary close to the decision."
          />
          <ValueCard
            eyebrow="Coach"
            title="Qualification gets turned into execution"
            description="The coach ranks the best paths, highlights the gaps that matter, and tells the user what to do in the next 24 to 48 hours."
          />
          <ValueCard
            eyebrow="Tracker"
            title="Momentum survives beyond the first click"
            description="Saved opportunities, application stages, and recent coach activity stay inside one workspace instead of vanishing into notes."
          />
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                Featured listings
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight">
                The browse surface is only useful if the data is credible.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">
                These cards come straight from the live catalog the product uses
                for discovery, coaching, and tracking.
              </p>
            </div>
            <div className="grid gap-4">
              {featuredOpportunities.map((opportunity) => (
                <OpportunityCard
                  key={opportunity.id}
                  opportunity={opportunity}
                  compact
                />
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-[32px] border border-[var(--line)] bg-[rgba(17,21,31,0.96)] p-6 text-white shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/55">
                Source map
              </p>
              <div className="mt-6 space-y-4">
                {sourceBreakdown.map((entry) => (
                  <div
                    key={entry.label}
                    className="rounded-[24px] border border-white/10 bg-white/6 p-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-lg font-semibold text-white">{entry.label}</p>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/65">
                        {entry.count} live
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[32px] border border-[var(--line)] bg-white/82 p-6 shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                What the product helps with
              </p>
              <div className="mt-4 space-y-3">
                {[
                  "Find opportunities worth the effort before time gets wasted.",
                  "Keep official requirements and deadlines visible while tailoring materials.",
                  "Turn broad interest into a focused application queue with real next actions.",
                ].map((entry) => (
                  <div
                    key={entry}
                    className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] px-4 py-4"
                  >
                    <p className="text-sm leading-6 text-[var(--foreground)]">{entry}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[36px] border border-[var(--line)] bg-[linear-gradient(135deg,#0f151f_0%,#17333a_45%,#12736a_100%)] px-6 py-8 text-white shadow-[var(--card-shadow)] md:px-8 md:py-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
                Build signal
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight">
                The broad website is here. The strong core workflow is here too.
              </h2>
              <p className="mt-4 text-base leading-7 text-white/72">
                OpportunityOS is ready to show discovery, qualification, and
                application tracking as one connected product instead of a
                stitched demo.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                prefetch={false}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--foreground)]"
              >
                Open dashboard
              </Link>
              <Link
                href="/coach"
                prefetch={false}
                className="inline-flex items-center justify-center rounded-full border border-white/18 px-6 py-3 text-sm font-semibold text-white"
              >
                Ask the coach
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function MetricCard({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-[28px] border border-[var(--line)] bg-white/80 p-5 shadow-[var(--card-shadow)]">
      <p className="text-3xl font-display font-semibold text-[var(--foreground)]">
        {value}
      </p>
      <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">{label}</p>
      <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{note}</p>
    </div>
  );
}

function ValueCard({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[30px] border border-[var(--line)] bg-white/78 p-6 shadow-[var(--card-shadow)]">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-2xl font-semibold text-[var(--foreground)]">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{description}</p>
    </div>
  );
}

function buildBreakdown(
  catalog: CatalogOpportunity[],
  selector: (opportunity: CatalogOpportunity) => string,
) {
  const counts = new Map<string, number>();

  for (const opportunity of catalog) {
    const key = selector(opportunity);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((left, right) => right.count - left.count || left.label.localeCompare(right.label));
}
