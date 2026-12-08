import "server-only";
import { randomInt } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { apiJsonResponse, verifySameOrigin } from "@/lib/apiValidation";
import {
  ADMIN_SESSION_COOKIE,
  timingSafeEqualStrings,
  verifyAdminSessionToken,
  type AdminSessionPayload,
} from "@/lib/admin/session";

// Precomputed valid bcrypt cost-12 hash so unknown-email attempts take constant time.
const DUMMY_BCRYPT_HASH =
  "$2b$12$3u1Y2wJ4cX9qQ7n7e8L5uec7r7q1x5g0cY1Z6U0pL3M9i2G2W1Z7K";

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Constant-time email + bcrypt password check with randomized anti-enumeration failure delay.
 */
export async function verifyAdminCredentials(
  emailInput: string,
  passwordInput: string
): Promise<boolean> {
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
  const configuredHash = process.env.ADMIN_PASSWORD_HASH ?? "";

  const normalizedInputEmail = emailInput.trim().toLowerCase();
  const emailConfigured = configuredEmail.length > 0 && configuredHash.length >= 20;

  const emailMatches =
    emailConfigured &&
    timingSafeEqualStrings(normalizedInputEmail, configuredEmail);

  const hashToCheck = emailConfigured ? configuredHash : DUMMY_BCRYPT_HASH;
  let passwordMatches = false;
  try {
    passwordMatches = await bcrypt.compare(passwordInput, hashToCheck);
  } catch {
    passwordMatches = false;
  }

  if (emailConfigured && emailMatches && passwordMatches) {
    return true;
  }

  await sleep(250 + randomInt(0, 150));
  return false;
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}

export async function requireAdminPageSession(): Promise<AdminSessionPayload> {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export async function requireAdminApiSession(
  request: Request,
  options: { requireOrigin?: boolean } = {}
): Promise<
  { session: AdminSessionPayload } | { errorResponse: NextResponse }
> {
  if (options.requireOrigin) {
    const originError = verifySameOrigin(request);
    if (originError) {
      return { errorResponse: originError };
    }
  }

  const session = await getAdminSession();
  if (!session) {
    return {
      errorResponse: apiJsonResponse(
        { success: false, error: "Authentication required." },
        401
      ),
    };
  }

  return { session };
}
