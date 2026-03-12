import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { saveCoachRun, upsertViewer } from "@/db/queries";
import { isDatabaseConfigured } from "@/lib/runtime-config";
import { getCoachReply } from "@/lib/gradient";
import { limitCoach } from "@/lib/rate-limit";

type CoachRequest = {
  prompt?: string;
};

export async function POST(request: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const ipAddress =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";
  const rateLimit = await limitCoach(`coach:${userId}:${ipAddress}`);

  if (!rateLimit.success) {
    const retryAfter = rateLimit.reset
      ? Math.max(Math.ceil((rateLimit.reset - Date.now()) / 1000), 1)
      : 60;

    return NextResponse.json(
      {
        error: "Rate limit exceeded. Please wait a minute and try again.",
      },
      {
        status: 429,
        headers: buildRateLimitHeaders(rateLimit, retryAfter),
      },
    );
  }

  const body = (await request.json()) as CoachRequest;
  const prompt = body.prompt?.trim();

  if (!prompt) {
    return NextResponse.json(
      { error: "A prompt is required to generate an opportunity brief." },
      {
        status: 400,
        headers: buildRateLimitHeaders(rateLimit),
      },
    );
  }

  const result = await getCoachReply(prompt);
  const user = await currentUser();

  if (user && isDatabaseConfigured()) {
    const primaryEmail =
      user.emailAddresses.find(
        (email) => email.id === user.primaryEmailAddressId,
      )?.emailAddress ?? user.emailAddresses[0]?.emailAddress;

    if (primaryEmail) {
      try {
        const viewer = await upsertViewer({
          clerkUserId: user.id,
          email: primaryEmail,
          firstName: user.firstName,
          lastName: user.lastName,
          username: user.username,
        });

        await saveCoachRun(viewer.id, {
          prompt,
          response: result.reply,
          mode: result.mode,
        });
      } catch {
        // Keep the API responsive even if workspace persistence is unavailable.
      }
    }
  }

  return NextResponse.json(result, {
    headers: buildRateLimitHeaders(rateLimit),
  });
}

function buildRateLimitHeaders(
  rateLimit: Awaited<ReturnType<typeof limitCoach>>,
  retryAfter?: number,
) {
  const headers = new Headers();

  if (rateLimit.source === "upstash") {
    headers.set("X-RateLimit-Limit", String(rateLimit.limit));
    headers.set("X-RateLimit-Remaining", String(rateLimit.remaining));
    headers.set("X-RateLimit-Reset", String(rateLimit.reset));
  }

  if (retryAfter) {
    headers.set("Retry-After", String(retryAfter));
  }

  return headers;
}
