import {
  apiJsonResponse,
  methodNotAllowed,
  verifySameOrigin,
} from "@/lib/apiValidation";
import {
  ADMIN_SESSION_COOKIE,
  getAdminCookieOptions,
} from "@/lib/admin/session";

export async function POST(request: Request) {
  const originError = verifySameOrigin(request);
  if (originError) return originError;

  const response = apiJsonResponse({ success: true }, 200);
  response.cookies.set(
    ADMIN_SESSION_COOKIE,
    "",
    getAdminCookieOptions(true)
  );
  console.info("[admin] logout");
  return response;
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
