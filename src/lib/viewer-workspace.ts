import "server-only";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import type { ApplicationStatus } from "@/db/schema";
import {
  getCatalogOpportunities,
  getViewerWorkspaceSnapshot,
  upsertViewer,
} from "@/db/queries";
import {
  countDistinctSources,
  getDaysUntilDeadline,
  getDeadlineCountdown,
  getOpportunityUrgency,
  sortCatalogOpportunities,
  type CatalogOpportunity,
} from "@/lib/opportunity-catalog";
import { isDatabaseConfigured } from "@/lib/runtime-config";

type WorkspaceApplicationRecord = {
  id: number;
  opportunityId: string;
  status: ApplicationStatus;
  opportunity: CatalogOpportunity;
  updatedAt: string;
  createdAt: string;
  urgency: string;
  nextStep: string;
  deadlineCountdown: string;
};

type WorkspaceTrackerColumn = {
  status: ApplicationStatus;
  title: string;
  note: string;
  items: WorkspaceApplicationRecord[];
};

type WorkspaceCoachRun = {
  id: number;
  prompt: string;
  response: string;
  mode: "catalog" | "live";
  createdAt: string;
  title: string;
};

export async function getViewerWorkspace() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const catalog = await getCatalogOpportunities();
  const primaryEmail =
    user.emailAddresses.find(
      (email) => email.id === user.primaryEmailAddressId,
    )?.emailAddress ?? user.emailAddresses[0]?.emailAddress;
  const displayName =
    user.firstName ?? user.username ?? primaryEmail?.split("@")[0] ?? "Builder";

  let storageConnected = false;
  let savedOpportunityIds: string[] = [];
  let applicationRecords: WorkspaceApplicationRecord[] = [];
  let recentCoachRuns: WorkspaceCoachRun[] = [];

  if (isDatabaseConfigured() && primaryEmail) {
    try {
      const viewer = await upsertViewer({
        clerkUserId: user.id,
        email: primaryEmail,
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
      });
      const snapshot = await getViewerWorkspaceSnapshot(viewer.id);

      storageConnected = true;
      savedOpportunityIds = snapshot.savedRows.map((row) => row.opportunityId);
      applicationRecords = snapshot.applicationRows.map((record) =>
        mapApplicationRecord(record),
      );
      recentCoachRuns = snapshot.coachRows.map((run) => ({
        ...run,
        createdAt: formatDateTime(run.createdAt),
        title: summarizePrompt(run.prompt),
      }));
    } catch {
      storageConnected = false;
    }
  }

  const savedSet = new Set(savedOpportunityIds);
  const applicationStatusByOpportunity = Object.fromEntries(
    applicationRecords.map((record) => [record.opportunityId, record.status]),
  ) as Record<string, ApplicationStatus>;
  const trackedSet = new Set(applicationRecords.map((record) => record.opportunityId));
  const savedOpportunities = sortCatalogOpportunities(
    catalog.filter((opportunity) => savedSet.has(opportunity.id)),
  );
  const urgentCatalog = sortCatalogOpportunities(
    catalog.filter((opportunity) => {
      const daysUntilDeadline = getDaysUntilDeadline(opportunity);

      return opportunity.stage === "open" && daysUntilDeadline !== null;
    }),
  );
  const upcomingDeadlines = urgentCatalog.slice(0, 4);
  const recommendedNow = buildRecommendedNow(catalog, savedSet, trackedSet);
  const trackerColumns = buildTrackerColumns(applicationRecords);

  return {
    displayName,
    storageConnected,
    catalog,
    catalogCount: catalog.length,
    openCount: catalog.filter((opportunity) => opportunity.stage === "open").length,
    sourceCount: countDistinctSources(catalog),
    remoteCount: catalog.filter((opportunity) =>
      `${opportunity.location} ${opportunity.workMode}`.toLowerCase().includes("remote"),
    ).length,
    urgentCount: catalog.filter((opportunity) => {
      const daysUntilDeadline = getDaysUntilDeadline(opportunity);

      return opportunity.stage === "open" && daysUntilDeadline !== null && daysUntilDeadline <= 10;
    }).length,
    savedCount: savedOpportunityIds.length,
    savedOpportunityIds,
    savedOpportunities,
    applicationCount: applicationRecords.length,
    applicationRecords,
    applicationStatusByOpportunity,
    recentCoachRuns,
    trackerColumns,
    upcomingDeadlines,
    recommendedNow,
    typeBreakdown: buildBreakdown(catalog, (opportunity) => opportunity.type),
    sourceBreakdown: buildBreakdown(catalog, (opportunity) => opportunity.sourceName),
  };
}

function mapApplicationRecord(record: {
  id: number;
  opportunityId: string;
  status: ApplicationStatus;
  updatedAt: Date;
  createdAt: Date;
  opportunity: CatalogOpportunity;
}) {
  return {
    id: record.id,
    opportunityId: record.opportunityId,
    status: record.status,
    opportunity: record.opportunity,
    updatedAt: formatDateTime(record.updatedAt),
    createdAt: formatDateTime(record.createdAt),
    urgency: getOpportunityUrgency(record.opportunity),
    nextStep: getStatusNextStep(record.status, record.opportunity),
    deadlineCountdown: getDeadlineCountdown(record.opportunity),
  };
}

function buildTrackerColumns(records: WorkspaceApplicationRecord[]): WorkspaceTrackerColumn[] {
  const columnMeta: Array<{
    status: ApplicationStatus;
    title: string;
    note: string;
  }> = [
    {
      status: "research",
      title: "Research",
      note: "Validate fit, eligibility, and timing before committing effort.",
    },
    {
      status: "applying",
      title: "Applying",
      note: "Materials are being tailored and the official form is in progress.",
    },
    {
      status: "reviewing",
      title: "Reviewing",
      note: "The core submission exists; now the quality bar has to hold.",
    },
    {
      status: "waiting",
      title: "Waiting",
      note: "Submission is out, follow-up is staged, and interview prep is next.",
    },
  ];

  return columnMeta.map((column) => ({
    ...column,
    items: records
      .filter((record) => record.status === column.status)
      .sort(compareApplicationRecords),
  }));
}

function buildRecommendedNow(
  catalog: CatalogOpportunity[],
  savedSet: Set<string>,
  trackedSet: Set<string>,
) {
  return sortCatalogOpportunities(
    catalog.filter(
      (opportunity) =>
        opportunity.stage === "open" &&
        !trackedSet.has(opportunity.id) &&
        !savedSet.has(opportunity.id),
    ),
  ).slice(0, 4);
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

function compareApplicationRecords(
  left: WorkspaceApplicationRecord,
  right: WorkspaceApplicationRecord,
) {
  const leftDeadline = getDaysUntilDeadline(left.opportunity);
  const rightDeadline = getDaysUntilDeadline(right.opportunity);

  if (leftDeadline !== null && rightDeadline !== null) {
    return leftDeadline - rightDeadline;
  }

  if (leftDeadline !== null) {
    return -1;
  }

  if (rightDeadline !== null) {
    return 1;
  }

  return left.opportunity.title.localeCompare(right.opportunity.title);
}

function getStatusNextStep(
  status: ApplicationStatus,
  opportunity: CatalogOpportunity,
) {
  switch (status) {
    case "research":
      return opportunity.nextAction;
    case "applying":
      return "Tailor your resume, narrative, and work samples to the official application requirements.";
    case "reviewing":
      return "Run a final requirement check, proof every field, and confirm each attachment before submission.";
    case "waiting":
      return "Monitor the timeline, prep follow-up materials, and be ready for interview or selection updates.";
  }
}

function summarizePrompt(prompt: string) {
  if (prompt.length <= 96) {
    return prompt;
  }

  return `${prompt.slice(0, 93).trimEnd()}...`;
}

function formatDateTime(value: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
  }).format(value);
}
