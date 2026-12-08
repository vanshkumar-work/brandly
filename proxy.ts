import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/admin/session";

const ADMIN_NOINDEX_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
} as const;

function applyAdminHeaders(response: NextResponse): NextResponse {
  response.headers.set("Cache-Control", ADMIN_NOINDEX_HEADERS["Cache-Control"]);
  response.headers.set("X-Robots-Tag", ADMIN_NOINDEX_HEADERS["X-Robots-Tag"]);
  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/api/admin/login" || pathname === "/api/admin/logout") {
    return applyAdminHeaders(NextResponse.next());
  }

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSessionToken(token);

  if (pathname.startsWith("/api/admin")) {
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Authentication required." },
        {
          status: 401,
          headers: {
            ...ADMIN_NOINDEX_HEADERS,
            "X-Content-Type-Options": "nosniff",
          },
        }
      );
    }
    return applyAdminHeaders(NextResponse.next());
  }

  if (pathname === "/admin/login") {
    if (session) {
      return applyAdminHeaders(
        NextResponse.redirect(new URL("/admin", request.url))
      );
    }
    return applyAdminHeaders(NextResponse.next());
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (!session) {
      return applyAdminHeaders(
        NextResponse.redirect(new URL("/admin/login", request.url))
      );
    }
    return applyAdminHeaders(NextResponse.next());
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
