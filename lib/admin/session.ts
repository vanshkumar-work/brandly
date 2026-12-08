import { createHash, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";

export const ADMIN_SESSION_COOKIE = "brandly_admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60; // 8 hours
const SESSION_ISSUER = "brandly:admin";
const SESSION_AUDIENCE = "brandly:admin";

export interface AdminSessionPayload {
  email: string;
  exp: number;
}

export function timingSafeEqualStrings(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a, "utf8").digest();
  const hashB = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(hashA, hashB);
}

function getSessionSecretKey(): Uint8Array | null {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 16) {
    return null;
  }
  return new TextEncoder().encode(secret);
}

export async function signAdminSessionToken(email: string): Promise<string> {
  const secretKey = getSessionSecretKey();
  if (!secretKey) {
    throw new Error("Missing or too-short ADMIN_SESSION_SECRET.");
  }

  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(email.trim().toLowerCase())
    .setIssuer(SESSION_ISSUER)
    .setAudience(SESSION_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${ADMIN_SESSION_TTL_SECONDS}s`)
    .sign(secretKey);
}

export async function verifyAdminSessionToken(
  token: string | undefined
): Promise<AdminSessionPayload | null> {
  if (!token || token.length > 2048) {
    return null;
  }

  const secretKey = getSessionSecretKey();
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!secretKey || !configuredEmail) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, secretKey, {
      algorithms: ["HS256"],
      issuer: SESSION_ISSUER,
      audience: SESSION_AUDIENCE,
    });

    if (
      payload.role !== "admin" ||
      typeof payload.sub !== "string" ||
      typeof payload.exp !== "number"
    ) {
      return null;
    }

    if (!timingSafeEqualStrings(payload.sub.toLowerCase(), configuredEmail)) {
      return null;
    }

    return { email: payload.sub, exp: payload.exp };
  } catch {
    return null;
  }
}

export function getAdminCookieOptions(isClear: boolean = false) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: isClear ? 0 : ADMIN_SESSION_TTL_SECONDS,
  };
}
