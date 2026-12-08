import { extractPhoneDigits, unsanitizeDisplayValue } from "@/lib/sanitize";

export function buildSafeExternalUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const clean = unsanitizeDisplayValue(raw).trim();
  if (!clean) return null;
  try {
    const parsed = new URL(/^https?:\/\//i.test(clean) ? clean : `https://${clean}`);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function buildInstagramUrl(handleOrUrl: string | null | undefined): string | null {
  if (!handleOrUrl) return null;
  const clean = unsanitizeDisplayValue(handleOrUrl).trim();
  if (!clean) return null;

  if (/^https?:\/\//i.test(clean)) {
    try {
      const parsed = new URL(clean);
      const host = parsed.hostname.toLowerCase();
      if (host === "instagram.com" || host === "www.instagram.com") {
        parsed.protocol = "https:";
        return parsed.toString();
      }
      return null;
    } catch {
      return null;
    }
  }

  const username = clean.replace(/^@+/, "").trim();
  if (!/^[a-zA-Z0-9._]{1,60}$/.test(username)) {
    return null;
  }
  return `https://instagram.com/${encodeURIComponent(username)}`;
}

export function buildAdminWhatsAppUrl(
  phone: string | null | undefined,
  greeting: string
): string | null {
  const digits = extractPhoneDigits(phone);
  if (digits.length < 7) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(greeting)}`;
}

export function buildMailtoUrl(
  email: string | null | undefined,
  subject: string
): string | null {
  if (!email) return null;
  const clean = unsanitizeDisplayValue(email).trim();
  if (!clean || !clean.includes("@")) return null;
  return `mailto:${clean}?subject=${encodeURIComponent(subject)}`;
}
