import {
  apiJsonResponse,
  apiServerErrorResponse,
  methodNotAllowed,
  readBoundedJson,
  verifyJsonContentType,
  verifySameOrigin,
} from "@/lib/apiValidation";
import { verifyAdminCredentials } from "@/lib/admin/auth";
import { adminLoginSchema } from "@/lib/admin/schemas";
import {
  ADMIN_SESSION_COOKIE,
  getAdminCookieOptions,
  signAdminSessionToken,
} from "@/lib/admin/session";
import { enforceRateLimit } from "@/lib/rateLimit";

const MAX_LOGIN_BODY_BYTES = 4 * 1024; // 4 KB

export async function POST(request: Request) {
  try {
    const ctError = verifyJsonContentType(request);
    if (ctError) return ctError;

    const originError = verifySameOrigin(request);
    if (originError) return originError;

    // 5 attempts per 15 minutes per IP
    const rateResult = await enforceRateLimit(request, "admin-login", {
      maxRequests: 5,
      windowMinutes: 15,
    });
    if (!rateResult.allowed) {
      return apiJsonResponse(
        {
          success: false,
          error: "Too many login attempts. Please wait 15 minutes and try again.",
        },
        429,
        {
          "Retry-After": String(rateResult.retryAfterSeconds),
          "X-RateLimit-Limit": String(rateResult.limit),
          "X-RateLimit-Remaining": "0",
        }
      );
    }

    const rawBody = await readBoundedJson(request, MAX_LOGIN_BODY_BYTES);
    if ("errorResponse" in rawBody) return rawBody.errorResponse;

    const parsed = adminLoginSchema.safeParse(rawBody.body);
    if (!parsed.success) {
      return apiJsonResponse(
        { success: false, error: "Invalid email or password" },
        401
      );
    }

    const valid = await verifyAdminCredentials(
      parsed.data.email,
      parsed.data.password
    );
    if (!valid) {
      console.warn("[admin] login failed");
      return apiJsonResponse(
        { success: false, error: "Invalid email or password" },
        401
      );
    }

    const token = await signAdminSessionToken(parsed.data.email);
    const response = apiJsonResponse({ success: true }, 200);
    response.cookies.set(
      ADMIN_SESSION_COOKIE,
      token,
      getAdminCookieOptions(false)
    );
    console.info("[admin] login success");

    return response;
  } catch {
    console.error("[admin] login error", { code: "ADMIN_LOGIN_ERROR" });
    return apiServerErrorResponse();
  }
}

export async function GET() {
  return methodNotAllowed();
}
export async function PUT() {
  return methodNotAllowed();
}
export async function PATCH() {
  return methodNotAllowed();
}
export async function DELETE() {
  return methodNotAllowed();
}
export async function OPTIONS() {
  return methodNotAllowed();
}
export async function HEAD() {
  return methodNotAllowed();
}
