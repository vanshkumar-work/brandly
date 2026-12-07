/**
 * Server-side CAPTCHA verification integration (Cloudflare Turnstile / hCaptcha).
 *
 * Active only when `TURNSTILE_SECRET_KEY` is configured in server environment variables.
 * When unset, verification cleanly no-ops and relies on built-in honeypot + timing checks.
 */

export interface CaptchaVerificationResult {
  enabled: boolean;
  ok: boolean;
}

export async function verifyCaptchaToken(
  token: string | undefined,
  remoteIp: string
): Promise<CaptchaVerificationResult> {
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (!turnstileSecret) {
    return { enabled: false, ok: true };
  }

  if (!token || token.length < 10 || token.length > 4096) {
    return { enabled: true, ok: false };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const body = new URLSearchParams({
      secret: turnstileSecret,
      response: token,
    });
    if (remoteIp && remoteIp !== "unknown") {
      body.set("remoteip", remoteIp);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
        cache: "no-store",
        signal: controller.signal,
      }
    );
    clearTimeout(timeout);

    if (!res.ok) {
      return { enabled: true, ok: false };
    }

    const parsed = (await res.json()) as { success?: boolean };
    return { enabled: true, ok: parsed.success === true };
  } catch {
    return { enabled: true, ok: false };
  }
}
