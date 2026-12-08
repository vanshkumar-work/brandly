import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Distributed per-IP rate limiter for API routes.
 *
 * Uses `@upstash/ratelimit` + `@upstash/redis` when `UPSTASH_REDIS_REST_URL` and
 * `UPSTASH_REDIS_REST_TOKEN` are configured. Falls back to an in-memory per-instance
 * limiter with a console warning when Upstash environment variables are missing.
 */

export const RATE_LIMIT_MAX_REQUESTS = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_MEMORY_ENTRIES = 2000;

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimitOptions {
  maxRequests?: number;
  windowMinutes?: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
  backend: "upstash-redis" | "in-memory";
}

const memoryStore = new Map<string, RateLimitBucket>();
const upstashLimiters = new Map<string, Ratelimit>();
let cachedRedis: Redis | null | undefined;
let warnedMemoryFallback = false;

function getRedisClient(): Redis | null {
  if (cachedRedis !== undefined) {
    return cachedRedis;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    cachedRedis = null;
    if (!warnedMemoryFallback) {
      warnedMemoryFallback = true;
      console.warn(
        "[rateLimit] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN not configured; falling back to in-memory per-instance rate limiter."
      );
    }
    return null;
  }

  cachedRedis = new Redis({ url, token });
  return cachedRedis;
}

function getUpstashRatelimiter(
  maxRequests: number,
  windowMinutes: number
): Ratelimit | null {
  const redis = getRedisClient();
  if (!redis) return null;

  const cacheKey = `${maxRequests}:${windowMinutes}m`;
  let limiter = upstashLimiters.get(cacheKey);
  if (!limiter) {
    limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(maxRequests, `${windowMinutes} m`),
      prefix: "brandly:rl",
      analytics: false,
    });
    upstashLimiters.set(cacheKey, limiter);
  }
  return limiter;
}

function pruneMemoryStore(now: number): void {
  if (memoryStore.size < MAX_MEMORY_ENTRIES) return;
  for (const [key, bucket] of memoryStore.entries()) {
    if (bucket.resetAt <= now) {
      memoryStore.delete(key);
    }
  }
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

function checkMemoryRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  pruneMemoryStore(now);

  const existing = memoryStore.get(key);
  if (!existing || existing.resetAt <= now) {
    memoryStore.set(key, {
      count: 1,
      resetAt: now + windowMs,
    });
    return {
      allowed: true,
      limit: maxRequests,
      remaining: maxRequests - 1,
      retryAfterSeconds: Math.ceil(windowMs / 1000),
      backend: "in-memory",
    };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      limit: maxRequests,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      backend: "in-memory",
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    limit: maxRequests,
    remaining: Math.max(0, maxRequests - existing.count),
    retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    backend: "in-memory",
  };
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
  routeKey: string,
  options: RateLimitOptions = {}
): Promise<RateLimitResult> {
  const maxRequests = options.maxRequests ?? RATE_LIMIT_MAX_REQUESTS;
  const windowMinutes = options.windowMinutes ?? 10;
  const windowMs = windowMinutes * 60 * 1000;

  const ip = extractClientIp(request);
  const bucketKey = `${routeKey}:${ip}`;

  const upstashLimiter = getUpstashRatelimiter(maxRequests, windowMinutes);
  if (upstashLimiter) {
    try {
      const result = await upstashLimiter.limit(bucketKey);
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((result.reset - Date.now()) / 1000)
      );
      return {
        allowed: result.success,
        limit: result.limit,
        remaining: result.remaining,
        retryAfterSeconds,
        backend: "upstash-redis",
      };
    } catch {
      console.warn(
        "[rateLimit] Upstash request failed; falling back to in-memory limiter."
      );
    }
  }

  return checkMemoryRateLimit(bucketKey, maxRequests, windowMs);
}
