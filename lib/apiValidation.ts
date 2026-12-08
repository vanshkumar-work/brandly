import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import type { ZodType } from "zod";
import { verifyCaptchaToken } from "@/lib/captcha";
import { enforceRateLimit, extractClientIp } from "@/lib/rateLimit";

export const MAX_REQUEST_BODY_BYTES = 16 * 1024; // 16 KB
export const MIN_FORM_SUBMIT_MS = 1500; // 1.5 seconds
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000; // 24 hours

export function apiJsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow",
      Vary: "Origin",
      ...extraHeaders,
    },
  });
}

export function apiSuccessResponse(
  referenceId: string,
  message: string
): NextResponse {
  return apiJsonResponse({ success: true, referenceId, message }, 201);
}

export function apiConflictResponse(message: string): NextResponse {
  return apiJsonResponse({ success: false, error: message }, 409);
}

export function apiServerErrorResponse(): NextResponse {
  return apiJsonResponse(
    {
      success: false,
      error: "Unable to process your request right now. Please try again later.",
    },
    500
  );
}

export function methodNotAllowed(allow: string = "POST"): NextResponse {
  return apiJsonResponse(
    { success: false, error: "Method not allowed." },
    405,
    { Allow: allow }
  );
}

function isLoopbackHost(host: string): boolean {
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]" ||
    hostname === "::1"
  );
}

function getAllowedHostSet(request: Request): Set<string> {
  const hosts = new Set<string>();
  const hostHeader =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (hostHeader) {
    hosts.add(hostHeader.split(",")[0].trim().toLowerCase());
  }

  const configuredOrigins = process.env.ALLOWED_ORIGINS;
  if (configuredOrigins) {
    for (const entry of configuredOrigins.split(",")) {
      const trimmed = entry.trim();
      if (!trimmed) continue;
      try {
        hosts.add(new URL(trimmed).host.toLowerCase());
      } catch {
        // Ignore malformed optional allowlist entry
      }
    }
  }

  return hosts;
}

export function verifySameOrigin(request: Request): NextResponse | null {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite === "cross-site") {
    return apiJsonResponse({ success: false, error: "Forbidden origin." }, 403);
  }

  const originHeader = request.headers.get("origin");
  if (!originHeader) {
    return apiJsonResponse({ success: false, error: "Forbidden origin." }, 403);
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(originHeader);
  } catch {
    return apiJsonResponse({ success: false, error: "Forbidden origin." }, 403);
  }

  const protocolValid =
    parsedOrigin.protocol === "https:" ||
    (parsedOrigin.protocol === "http:" && isLoopbackHost(parsedOrigin.host));
  if (!protocolValid) {
    return apiJsonResponse({ success: false, error: "Forbidden origin." }, 403);
  }

  const allowedHosts = getAllowedHostSet(request);
  if (!allowedHosts.has(parsedOrigin.host.toLowerCase())) {
    return apiJsonResponse({ success: false, error: "Forbidden origin." }, 403);
  }

  return null;
}

export function verifyJsonContentType(request: Request): NextResponse | null {
  const raw = request.headers.get("content-type") ?? "";
  const mediaType = raw.split(";")[0]?.trim().toLowerCase();
  if (mediaType !== "application/json") {
    return apiJsonResponse(
      { success: false, error: "Unsupported content type." },
      415
    );
  }
  return null;
}

export async function readBoundedJson(
  request: Request,
  maxBytes: number = MAX_REQUEST_BODY_BYTES
): Promise<{ body: Record<string, unknown> } | { errorResponse: NextResponse }> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      return {
        errorResponse: apiJsonResponse(
          { success: false, error: "Request payload too large." },
          413
        ),
      };
    }
  }

  if (!request.body) {
    return {
      errorResponse: apiJsonResponse(
        { success: false, error: "Invalid request payload." },
        400
      ),
    };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;

      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return {
          errorResponse: apiJsonResponse(
            { success: false, error: "Request payload too large." },
            413
          ),
        };
      }
      chunks.push(value);
    }
  } catch {
    return {
      errorResponse: apiJsonResponse(
        { success: false, error: "Invalid request payload." },
        400
      ),
    };
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(new TextDecoder().decode(combined));
  } catch {
    return {
      errorResponse: apiJsonResponse(
        { success: false, error: "Invalid JSON payload." },
        400
      ),
    };
  }

  if (
    !parsedJson ||
    typeof parsedJson !== "object" ||
    Array.isArray(parsedJson)
  ) {
    return {
      errorResponse: apiJsonResponse(
        { success: false, error: "Invalid JSON payload." },
        400
      ),
    };
  }

  return { body: parsedJson as Record<string, unknown> };
}

/**
 * Runs public form API security & validation checks in strict order:
 * 1. Content-Type (`415`) -> 2. Origin (`403`) -> 3. Body size (`413`) ->
 * 4. Rate limit (`429`) -> 5. Honeypot (silent `200`, no DB save) & min-submit-time ->
 * 6. Optional CAPTCHA -> 7. Strict Zod schema (`400`).
 * (HTTP Method `405` is enforced by route exports.)
 */
export async function parseAndValidateRequest<
  T extends Record<string, unknown>,
>(
  request: Request,
  schema: ZodType<T>,
  routeKey: string
): Promise<{ data: T } | { earlyResponse: NextResponse }> {
  // 1. Content-Type check
  const contentTypeError = verifyJsonContentType(request);
  if (contentTypeError) {
    return { earlyResponse: contentTypeError };
  }

  // 2. Origin / CSRF check
  const originError = verifySameOrigin(request);
  if (originError) {
    return { earlyResponse: originError };
  }

  // 3. Body size pre-check
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (
      Number.isFinite(declaredLength) &&
      declaredLength > MAX_REQUEST_BODY_BYTES
    ) {
      return {
        earlyResponse: apiJsonResponse(
          { success: false, error: "Request payload too large." },
          413
        ),
      };
    }
  }

  // 4. Rate limiting (5 requests / 10 minutes / IP / route)
  const rateResult = await enforceRateLimit(request, routeKey);
  if (!rateResult.allowed) {
    return {
      earlyResponse: apiJsonResponse(
        {
          success: false,
          error: "Too many submissions. Please wait a few minutes and try again.",
        },
        429,
        {
          "Retry-After": String(rateResult.retryAfterSeconds),
          "X-RateLimit-Limit": String(rateResult.limit),
          "X-RateLimit-Remaining": "0",
        }
      ),
    };
  }

  // 5. Bounded JSON read & parse (also catches chunked payloads > 16 KB)
  const rawResult = await readBoundedJson(request, MAX_REQUEST_BODY_BYTES);
  if ("errorResponse" in rawResult) {
    return { earlyResponse: rawResult.errorResponse };
  }

  // 6. Honeypot (silent success without saving), min-submit-time, & CAPTCHA
  const { website, formStartedAt, turnstileToken, ...businessFields } =
    rawResult.body;

  if (typeof website === "string" && website.trim().length > 0) {
    return {
      earlyResponse: apiJsonResponse(
        {
          success: true,
          referenceId: generateReferenceId("OK"),
          message: "Submission received.",
        },
        200
      ),
    };
  }

  if (website !== undefined && typeof website !== "string") {
    return {
      earlyResponse: apiJsonResponse(
        { success: false, error: "Invalid submission format." },
        400
      ),
    };
  }

  const elapsedMs =
    typeof formStartedAt === "number" && Number.isFinite(formStartedAt)
      ? Date.now() - formStartedAt
      : -1;

  if (elapsedMs < MIN_FORM_SUBMIT_MS || elapsedMs > MAX_FORM_AGE_MS) {
    return {
      earlyResponse: apiJsonResponse(
        {
          success: false,
          error: "Please take a moment to review your details and try again.",
        },
        400
      ),
    };
  }

  const clientIp = extractClientIp(request);
  const captchaResult = await verifyCaptchaToken(
    typeof turnstileToken === "string" ? turnstileToken : undefined,
    clientIp
  );
  if (!captchaResult.ok) {
    return {
      earlyResponse: apiJsonResponse(
        {
          success: false,
          error: "Security verification failed. Please refresh and try again.",
        },
        400
      ),
    };
  }

  // 7. Strict Zod validation
  const parsed = schema.safeParse(businessFields);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      earlyResponse: apiJsonResponse(
        {
          success: false,
          error:
            firstIssue?.message ?? "Please review the form fields and try again.",
        },
        400
      ),
    };
  }

  return { data: parsed.data };
}

export function generateReferenceId(prefix: string): string {
  const randomPart = randomBytes(4).toString("hex").toUpperCase();
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${timePart}${randomPart}`;
}

export function formatDbReferenceId(
  prefix: string,
  uuid: string | undefined
): string {
  if (uuid && uuid.length >= 8) {
    return `${prefix}-${uuid.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
  }
  return generateReferenceId(prefix);
}
