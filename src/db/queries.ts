import "server-only";
import { and, desc, eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import {
  applicationRecords,
  coachRuns,
  opportunities,
  savedOpportunities,
  type ApplicationStatus,
  type CoachMode,
  users,
} from "@/db/schema";
import {
  officialOpportunityCatalog,
  sortCatalogOpportunities,
  type CatalogOpportunity,
} from "@/lib/opportunity-catalog";
import { isDatabaseConfigured } from "@/lib/runtime-config";

type ViewerIdentity = {
  clerkUserId: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  username: string | null;
};

type DbOpportunity = typeof opportunities.$inferSelect;

const CATALOG_SYNC_WINDOW_MS = 10 * 60 * 1000;
let lastCatalogSyncAt = 0;

export async function getCatalogOpportunities() {
  if (!isDatabaseConfigured()) {
    return sortCatalogOpportunities(officialOpportunityCatalog);
  }

  try {
    await syncOpportunityCatalog();

    const db = getDb();
    const rows = await db.select().from(opportunities);

    return sortCatalogOpportunities(rows.map(mapDbOpportunity));
  } catch {
    return sortCatalogOpportunities(officialOpportunityCatalog);
  }
}

export async function syncOpportunityCatalog() {
  if (!isDatabaseConfigured()) {
    return;
  }

  const now = Date.now();

  if (now - lastCatalogSyncAt < CATALOG_SYNC_WINDOW_MS) {
    return;
  }

  const db = getDb();
  const syncedAt = new Date();

  await db
    .insert(opportunities)
    .values(
      officialOpportunityCatalog.map((opportunity) => ({
        id: opportunity.id,
        title: opportunity.title,
        organization: opportunity.organization,
        type: opportunity.type,
        stage: opportunity.stage,
        workMode: opportunity.workMode,
        region: opportunity.region,
        location: opportunity.location,
        reward: opportunity.reward,
        deadlineLabel: opportunity.deadlineLabel,
        deadlineAt: opportunity.deadlineAt
          ? new Date(opportunity.deadlineAt)
          : null,
        sourceName: opportunity.sourceName,
        sourceUrl: opportunity.sourceUrl,
        applyUrl: opportunity.applyUrl,
        summary: opportunity.summary,
        eligibility: opportunity.eligibility,
        nextAction: opportunity.nextAction,
        tags: opportunity.tags,
        verifiedAt: new Date(`${opportunity.verifiedAt}T00:00:00Z`),
        updatedAt: syncedAt,
      })),
    )
    .onConflictDoUpdate({
      target: opportunities.id,
      set: {
        title: sql`excluded.title`,
        organization: sql`excluded.organization`,
        type: sql`excluded.type`,
        stage: sql`excluded.stage`,
        workMode: sql`excluded.work_mode`,
        region: sql`excluded.region`,
        location: sql`excluded.location`,
        reward: sql`excluded.reward`,
        deadlineLabel: sql`excluded.deadline_label`,
        deadlineAt: sql`excluded.deadline_at`,
        sourceName: sql`excluded.source_name`,
        sourceUrl: sql`excluded.source_url`,
        applyUrl: sql`excluded.apply_url`,
        summary: sql`excluded.summary`,
        eligibility: sql`excluded.eligibility`,
        nextAction: sql`excluded.next_action`,
        tags: sql`excluded.tags`,
        verifiedAt: sql`excluded.verified_at`,
        updatedAt: sql`excluded.updated_at`,
      },
    });

  lastCatalogSyncAt = now;
}

export async function upsertViewer(identity: ViewerIdentity) {
  const db = getDb();
  const now = new Date();

  const [viewer] = await db
    .insert(users)
    .values({
      clerkUserId: identity.clerkUserId,
      email: identity.email,
      firstName: identity.firstName,
      lastName: identity.lastName,
      username: identity.username,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: users.clerkUserId,
      set: {
        email: identity.email,
        firstName: identity.firstName,
        lastName: identity.lastName,
        username: identity.username,
        updatedAt: now,
      },
    })
    .returning();

  return viewer;
}

export async function getViewerWorkspaceSnapshot(viewerId: number) {
  const db = getDb();

  const [savedRows, applicationRows, coachRows] = await Promise.all([
    db
      .select({
        opportunityId: savedOpportunities.opportunityId,
        createdAt: savedOpportunities.createdAt,
      })
      .from(savedOpportunities)
      .where(eq(savedOpportunities.userId, viewerId))
      .orderBy(desc(savedOpportunities.createdAt)),
    db
      .select({
        record: applicationRecords,
        opportunity: opportunities,
      })
      .from(applicationRecords)
      .innerJoin(
        opportunities,
        eq(applicationRecords.opportunityId, opportunities.id),
      )
      .where(eq(applicationRecords.userId, viewerId))
      .orderBy(desc(applicationRecords.updatedAt)),
    db
      .select({
        id: coachRuns.id,
        prompt: coachRuns.prompt,
        response: coachRuns.response,
        mode: coachRuns.mode,
        createdAt: coachRuns.createdAt,
      })
      .from(coachRuns)
      .where(eq(coachRuns.userId, viewerId))
      .orderBy(desc(coachRuns.createdAt))
      .limit(5),
  ]);

  return {
    savedRows,
    applicationRows: applicationRows.map((row) => ({
      ...row.record,
      opportunity: mapDbOpportunity(row.opportunity),
    })),
    coachRows,
  };
}

export async function toggleSavedOpportunity(
  viewerId: number,
  opportunityId: string,
) {
  const db = getDb();
  const [existing] = await db
    .select({ id: savedOpportunities.id })
    .from(savedOpportunities)
    .where(
      and(
        eq(savedOpportunities.userId, viewerId),
        eq(savedOpportunities.opportunityId, opportunityId),
      ),
    )
    .limit(1);

  if (existing) {
    await db
      .delete(savedOpportunities)
      .where(eq(savedOpportunities.id, existing.id));

    return { saved: false };
  }

  await db.insert(savedOpportunities).values({
    userId: viewerId,
    opportunityId,
  });

  return { saved: true };
}

export async function setApplicationStatus(
  viewerId: number,
  opportunityId: string,
  status: ApplicationStatus,
) {
  const db = getDb();
  const now = new Date();

  await db
    .insert(savedOpportunities)
    .values({
      userId: viewerId,
      opportunityId,
    })
    .onConflictDoNothing();

  await db
    .insert(applicationRecords)
    .values({
      userId: viewerId,
      opportunityId,
      status,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: [applicationRecords.userId, applicationRecords.opportunityId],
      set: {
        status,
        updatedAt: now,
      },
    });
}

export async function removeApplicationRecord(
  viewerId: number,
  opportunityId: string,
) {
  const db = getDb();

  await db
    .delete(applicationRecords)
    .where(
      and(
        eq(applicationRecords.userId, viewerId),
        eq(applicationRecords.opportunityId, opportunityId),
      ),
    );
}

export async function saveCoachRun(
  viewerId: number,
  payload: {
    prompt: string;
    response: string;
    mode: CoachMode;
  },
) {
  const db = getDb();

  await db.insert(coachRuns).values({
    userId: viewerId,
    prompt: payload.prompt,
    response: payload.response,
    mode: payload.mode,
  });
}

function mapDbOpportunity(opportunity: DbOpportunity): CatalogOpportunity {
  return {
    id: opportunity.id,
    title: opportunity.title,
    organization: opportunity.organization,
    type: opportunity.type,
    stage: opportunity.stage,
    workMode: opportunity.workMode,
    region: opportunity.region,
    location: opportunity.location,
    reward: opportunity.reward,
    deadlineLabel: opportunity.deadlineLabel,
    deadlineAt: opportunity.deadlineAt
      ? opportunity.deadlineAt.toISOString()
      : null,
    sourceName: opportunity.sourceName,
    sourceUrl: opportunity.sourceUrl,
    applyUrl: opportunity.applyUrl,
    summary: opportunity.summary,
    eligibility: opportunity.eligibility,
    nextAction: opportunity.nextAction,
    tags: opportunity.tags,
    verifiedAt: opportunity.verifiedAt.toISOString().slice(0, 10),
  };
}
