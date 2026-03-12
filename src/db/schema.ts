import {
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  unique,
} from "drizzle-orm/pg-core";

export const opportunityTypeValues = [
  "Scholarship",
  "Fellowship",
  "Challenge",
  "Internship",
] as const;

export const opportunityStageValues = ["open", "upcoming"] as const;

export const applicationStatusValues = [
  "research",
  "applying",
  "reviewing",
  "waiting",
] as const;

export const coachModeValues = ["catalog", "live"] as const;

export type OpportunityType = (typeof opportunityTypeValues)[number];
export type OpportunityStage = (typeof opportunityStageValues)[number];
export type ApplicationStatus = (typeof applicationStatusValues)[number];
export type CoachMode = (typeof coachModeValues)[number];

export const opportunityType = pgEnum("opportunity_type", opportunityTypeValues);
export const opportunityStage = pgEnum(
  "opportunity_stage",
  opportunityStageValues,
);

export const applicationStatus = pgEnum(
  "application_status",
  applicationStatusValues,
);

export const coachMode = pgEnum("coach_mode", coachModeValues);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  clerkUserId: text("clerk_user_id").notNull().unique(),
  email: text("email").notNull(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  username: text("username"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const opportunities = pgTable("opportunities", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  organization: text("organization").notNull(),
  type: opportunityType("type").notNull(),
  stage: opportunityStage("stage").notNull(),
  workMode: text("work_mode").notNull(),
  region: text("region").notNull(),
  location: text("location").notNull(),
  reward: text("reward").notNull(),
  deadlineLabel: text("deadline_label").notNull(),
  deadlineAt: timestamp("deadline_at", { withTimezone: true }),
  sourceName: text("source_name").notNull(),
  sourceUrl: text("source_url").notNull(),
  applyUrl: text("apply_url").notNull(),
  summary: text("summary").notNull(),
  eligibility: text("eligibility").notNull(),
  nextAction: text("next_action").notNull(),
  tags: text("tags").array().notNull(),
  verifiedAt: timestamp("verified_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const savedOpportunities = pgTable(
  "saved_opportunities",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    opportunityId: text("opportunity_id")
      .notNull()
      .references(() => opportunities.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [unique("saved_opportunities_user_opportunity_unique").on(table.userId, table.opportunityId)],
);

export const applicationRecords = pgTable(
  "application_records",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    opportunityId: text("opportunity_id")
      .notNull()
      .references(() => opportunities.id, { onDelete: "cascade" }),
    status: applicationStatus("status").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [unique("application_records_user_opportunity_unique").on(table.userId, table.opportunityId)],
);

export const coachRuns = pgTable("coach_runs", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  prompt: text("prompt").notNull(),
  response: text("response").notNull(),
  mode: coachMode("mode").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
