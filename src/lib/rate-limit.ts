import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { isRateLimitConfigured } from "@/lib/runtime-config";

type RateLimitResult = {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
  source: "upstash" | "bypass";
};

let ratelimit: Ratelimit | null = null;

function getRatelimit() {
  if (!isRateLimitConfigured()) {
    return null;
  }

  if (!ratelimit) {
    ratelimit = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(8, "1 m"),
      analytics: true,
      prefix: "opportunityos:coach",
    });
  }

  return ratelimit;
}

export async function limitCoach(identifier: string): Promise<RateLimitResult> {
  const limiter = getRatelimit();

  if (!limiter) {
    return {
      success: true,
      limit: 0,
      remaining: 0,
      reset: 0,
      source: "bypass",
    };
  }

  const result = await limiter.limit(identifier);

  return {
    success: result.success,
    limit: result.limit,
    remaining: result.remaining,
    reset: result.reset,
    source: "upstash",
  };
}
