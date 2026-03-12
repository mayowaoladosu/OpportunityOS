CREATE TYPE "public"."coach_mode" AS ENUM('catalog', 'live');--> statement-breakpoint
CREATE TYPE "public"."opportunity_stage" AS ENUM('open', 'upcoming');--> statement-breakpoint
CREATE TYPE "public"."opportunity_type" AS ENUM('Scholarship', 'Fellowship', 'Challenge', 'Internship');--> statement-breakpoint
CREATE TABLE "coach_runs" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"prompt" text NOT NULL,
	"response" text NOT NULL,
	"mode" "coach_mode" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "opportunities" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"organization" text NOT NULL,
	"type" "opportunity_type" NOT NULL,
	"stage" "opportunity_stage" NOT NULL,
	"work_mode" text NOT NULL,
	"region" text NOT NULL,
	"location" text NOT NULL,
	"reward" text NOT NULL,
	"deadline_label" text NOT NULL,
	"deadline_at" timestamp with time zone,
	"source_name" text NOT NULL,
	"source_url" text NOT NULL,
	"apply_url" text NOT NULL,
	"summary" text NOT NULL,
	"eligibility" text NOT NULL,
	"next_action" text NOT NULL,
	"tags" text[] NOT NULL,
	"verified_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "coach_runs" ADD CONSTRAINT "coach_runs_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "application_records" ADD CONSTRAINT "application_records_opportunity_id_opportunities_id_fk" FOREIGN KEY ("opportunity_id") REFERENCES "public"."opportunities"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "saved_opportunities" ADD CONSTRAINT "saved_opportunities_opportunity_id_opportunities_id_fk" FOREIGN KEY ("opportunity_id") REFERENCES "public"."opportunities"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "application_records" DROP COLUMN "next_step";--> statement-breakpoint
ALTER TABLE "application_records" DROP COLUMN "urgency";--> statement-breakpoint
ALTER TABLE "application_records" DROP COLUMN "deadline";