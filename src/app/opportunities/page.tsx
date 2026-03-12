import Link from "next/link";
import { OpportunityCard } from "@/components/opportunity-card";
import { SiteHeader } from "@/components/site-header";
import { getViewerWorkspace } from "@/lib/viewer-workspace";

type OpportunitiesPageProps = {
  searchParams: Promise<{
    filter?: string;
  }>;
};

const filters = [
  { key: "all", label: "All" },
  { key: "scholarships", label: "Scholarships" },
  { key: "internships", label: "Internships" },
  { key: "fellowships", label: "Fellowships" },
  { key: "challenges", label: "Challenges" },
  { key: "remote", label: "Remote-friendly" },
  { key: "global", label: "Global reach" },
] as const;

export default async function OpportunitiesPage({
  searchParams,
}: OpportunitiesPageProps) {
  const params = await searchParams;
  const activeFilter =
    typeof params.filter === "string" ? params.filter : "all";
  const workspace = await getViewerWorkspace();
  const filteredCatalog = workspace.catalog.filter((opportunity) =>
    matchesFilter(opportunity, activeFilter),
  );

  return (
    <div className="min-h-screen pb-16">
      <SiteHeader currentPath="/opportunities" />
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:px-8 lg:px-10">
        <section className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
              Opportunity intelligence
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Browse the real catalog, save the right targets, and push them
              into the tracker when they deserve effort.
            </h1>
            <p className="mt-4 text-base leading-7 text-[var(--muted)]">
              Every listing stays tied to an official source, a verified
              deadline label, and a concrete next action.
            </p>
          </div>
          <div className="rounded-[28px] border border-[var(--line)] bg-white/82 px-5 py-4 shadow-[var(--card-shadow)]">
            <p className="text-sm text-[var(--muted)]">Current view</p>
            <p className="mt-2 text-xl font-semibold text-[var(--foreground)]">
              {filteredCatalog.length} opportunities match this filter
            </p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {workspace.savedCount} saved and {workspace.applicationCount} already
              in motion inside your workspace.
            </p>
          </div>
        </section>

        <section className="flex flex-wrap gap-3">
          {filters.map((filter) => {
            const href =
              filter.key === "all"
                ? "/opportunities"
                : `/opportunities?filter=${filter.key}`;
            const isActive = filter.key === activeFilter;

            return (
              <Link
                key={filter.key}
                href={href}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  isActive
                    ? "bg-[var(--foreground)] text-white"
                    : "border border-[var(--line)] bg-white/80 text-[var(--foreground)]"
                }`}
              >
                {filter.label}
              </Link>
            );
          })}
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          {filteredCatalog.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              saved={workspace.savedOpportunityIds.includes(opportunity.id)}
              applicationStatus={
                workspace.applicationStatusByOpportunity[opportunity.id]
              }
              enableActions
              storageConnected={workspace.storageConnected}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

function matchesFilter(
  opportunity: (Awaited<ReturnType<typeof getViewerWorkspace>>)["catalog"][number],
  filter: string,
) {
  switch (filter) {
    case "scholarships":
      return opportunity.type === "Scholarship";
    case "internships":
      return opportunity.type === "Internship";
    case "fellowships":
      return opportunity.type === "Fellowship";
    case "challenges":
      return opportunity.type === "Challenge";
    case "remote":
      return `${opportunity.location} ${opportunity.workMode}`
        .toLowerCase()
        .includes("remote");
    case "global":
      return opportunity.region.toLowerCase().includes("global");
    default:
      return true;
  }
}
