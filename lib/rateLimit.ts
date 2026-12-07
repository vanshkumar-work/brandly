/**
 * Sliding/fixed-window per-IP rate limiter for API routes.
 *
 * Uses Upstash Redis REST API (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`)
 * when configured for cross-instance enforcement on Vercel Serverless Functions.
 * Falls back to an in-memory fixed-window Map per runtime instance when Redis is not set.
 */

export const RATE_LIMIT_MAX_REQUESTS = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_MEMORY_ENTRIES = 2000;

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
  backend: "upstash-redis" | "in-memory";
}

const memoryStore = new Map<string, RateLimitBucket>();

function pruneMemoryStore(now: number): void {
  if (memoryStore.size < MAX_MEMORY_ENTRIES) return;
  for (const [key, bucket] of memoryStore.entries()) {
    if (bucket.resetAt <= now) {
      memoryStore.delete(key);
    }
  }
  // Evict oldest keys if still above cap after removing expired entries
  if (memoryStore.size >= MAX_MEMORY_ENTRIES) {
    const excess = memoryStore.size - Math.floor(MAX_MEMORY_ENTRIES * 0.75);
    let removed = 0;
    for (const key of memoryStore.keys()) {
      memoryStore.delete(key);
      removed += 1;
      if (removed >= excess) break;
    }
  }
}

function checkMemoryRateLimit(key: string): RateLimitResult {
  const now = Date.now();
  pruneMemoryStore(now);

  const existing = memoryStore.get(key);
  if (!existing || existing.resetAt <= now) {
    memoryStore.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return {
      allowed: true,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining: RATE_LIMIT_MAX_REQUESTS - 1,
      retryAfterSeconds: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000),
      backend: "in-memory",
    };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      backend: "in-memory",
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    limit: RATE_LIMIT_MAX_REQUESTS,
    remaining: Math.max(0, RATE_LIMIT_MAX_REQUESTS - existing.count),
    retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    backend: "in-memory",
  };
}

async function checkUpstashRateLimit(key: string): Promise<RateLimitResult | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);

    const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["PEXPIRE", key, RATE_LIMIT_WINDOW_MS, "NX"],
        ["PTTL", key],
      ]),
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!response.ok) return null;
    const data = (await response.json()) as Array<{ result?: unknown }>;
    const count = Number(data?.[0]?.result ?? 0);
    const ttlMs = Math.max(1000, Number(data?.[2]?.result ?? RATE_LIMIT_WINDOW_MS));

    if (!Number.isFinite(count) || count <= 0) return null;

    return {
      allowed: count <= RATE_LIMIT_MAX_REQUESTS,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining: Math.max(0, RATE_LIMIT_MAX_REQUESTS - count),
      retryAfterSeconds: Math.ceil(ttlMs / 1000),
      backend: "upstash-redis",
    };
  } catch {
    return null;
  }
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first && first.length <= 64) return first;
  }
  const realIp =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-vercel-forwarded-for");
  if (realIp) {
    const clean = realIp.trim();
    if (clean.length <= 64) return clean;
  }
  return "unknown";
}

export async function enforceRateLimit(
  request: Request,
  routeKey: string
): Promise<RateLimitResult> {
  const ip = extractClientIp(request);
  const bucketKey = `brandly:rl:${routeKey}:${ip}`;

  const distributed = await checkUpstashRateLimit(bucketKey);
  if (distributed) {
    return distributed;
  }

  return checkMemoryRateLimit(bucketKey);
}
