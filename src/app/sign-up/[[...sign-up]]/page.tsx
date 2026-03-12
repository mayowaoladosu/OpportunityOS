import { SignUp } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getCatalogOpportunities } from "@/db/queries";
import { SiteHeader } from "@/components/site-header";
import { getDaysUntilDeadline } from "@/lib/opportunity-catalog";

export default async function SignUpPage() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  const catalog = await getCatalogOpportunities();
  const openCount = catalog.filter(
    (opportunity) => opportunity.stage === "open",
  ).length;
  const urgentCount = catalog.filter((opportunity) => {
    const daysUntilDeadline = getDaysUntilDeadline(opportunity);

    return (
      opportunity.stage === "open" &&
      daysUntilDeadline !== null &&
      daysUntilDeadline <= 10
    );
  }).length;

  return (
    <div className="min-h-screen pb-16">
      <SiteHeader currentPath="/sign-up" />
      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-10 md:px-8 lg:px-10">
        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand)]">
              Create your workspace
            </div>
            <div>
              <h1 className="font-display text-5xl leading-[1.02] tracking-tight md:text-6xl">
                Build one account and turn a scattered opportunity hunt into a
                real operating system.
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                Save the strongest opportunities, track application progress,
                and keep the coach tied to the same live catalog.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <AuthMetric
                label="Open now"
                value={String(openCount)}
                note="Opportunities you can act on immediately."
              />
              <AuthMetric
                label="Urgent"
                value={String(urgentCount)}
                note="Deadlines that need action this week."
              />
              <AuthMetric
                label="Coverage"
                value={String(new Set(catalog.map((item) => item.type)).size)}
                note="Distinct opportunity tracks in the catalog."
              />
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[32px] border border-[var(--line)] bg-white/88 p-5 shadow-[var(--card-shadow)]">
              <SignUp
                routing="path"
                path="/sign-up"
                signInUrl="/sign-in"
                fallbackRedirectUrl="/dashboard"
                appearance={{
                  elements: {
                    card: "shadow-none border-none bg-transparent",
                    rootBox: "w-full",
                  },
                }}
              />
            </div>
            <div className="rounded-[32px] border border-[var(--line)] bg-[rgba(17,21,31,0.96)] p-6 text-white shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/55">
                Why create an account
              </p>
              <div className="mt-5 space-y-4">
                {[
                  "Save opportunities from the explorer without losing the official source context.",
                  "Push strong targets into the tracker and keep every status move visible.",
                  "Store coach analyses so the shortlist, gaps, and next actions remain attached to your workspace.",
                ].map((entry) => (
                  <div
                    key={entry}
                    className="rounded-[22px] border border-white/10 bg-white/6 p-4 text-sm leading-6 text-white/78"
                  >
                    {entry}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function AuthMetric({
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
