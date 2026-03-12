"use server";

import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  applicationStatusValues,
  type ApplicationStatus,
} from "@/db/schema";
import {
  removeApplicationRecord,
  setApplicationStatus,
  syncOpportunityCatalog,
  toggleSavedOpportunity,
  upsertViewer,
} from "@/db/queries";
import { isDatabaseConfigured } from "@/lib/runtime-config";

export async function toggleSavedOpportunityAction(formData: FormData) {
  const opportunityId = readOpportunityId(formData);
  const viewer = await requireViewer();

  await syncOpportunityCatalog();
  await toggleSavedOpportunity(viewer.id, opportunityId);
  revalidateWorkspace();
}

export async function setApplicationStatusAction(formData: FormData) {
  const opportunityId = readOpportunityId(formData);
  const rawStatus = formData.get("status");

  if (
    typeof rawStatus !== "string" ||
    !applicationStatusValues.includes(rawStatus as ApplicationStatus)
  ) {
    throw new Error("Invalid application status.");
  }

  const viewer = await requireViewer();

  await syncOpportunityCatalog();
  await setApplicationStatus(viewer.id, opportunityId, rawStatus as ApplicationStatus);
  revalidateWorkspace();
}

export async function removeApplicationRecordAction(formData: FormData) {
  const opportunityId = readOpportunityId(formData);
  const viewer = await requireViewer();

  await removeApplicationRecord(viewer.id, opportunityId);
  revalidateWorkspace();
}

async function requireViewer() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const primaryEmail =
    user.emailAddresses.find(
      (email) => email.id === user.primaryEmailAddressId,
    )?.emailAddress ?? user.emailAddresses[0]?.emailAddress;

  if (!primaryEmail) {
    throw new Error("No primary email address is available for this account.");
  }

  return upsertViewer({
    clerkUserId: user.id,
    email: primaryEmail,
    firstName: user.firstName,
    lastName: user.lastName,
    username: user.username,
  });
}

function readOpportunityId(formData: FormData) {
  const opportunityId = formData.get("opportunityId");

  if (typeof opportunityId !== "string" || !opportunityId.trim()) {
    throw new Error("Opportunity id is required.");
  }

  return opportunityId;
}

function revalidateWorkspace() {
  revalidatePath("/dashboard");
  revalidatePath("/opportunities");
  revalidatePath("/tracker");
}
