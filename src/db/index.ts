import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/db/schema";
import { isDatabaseConfigured } from "@/lib/runtime-config";

export function getDb() {
  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const client = neon(process.env.DATABASE_URL!);

  return drizzle({ client, schema });
}
