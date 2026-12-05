"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const STORAGE_KEY = "brandly_cookie_consent_v1";
const CONSENT_EVENT = "brandly-cookie-consent-change";

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getConsentSnapshot(): boolean {
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
}

function getConsentServerSnapshot(): boolean {
  return false;
}

export function CookieBanner() {
  const visible = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot
  );

  function dismiss(choice: "accepted" | "essential") {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage errors
    }
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preference notice"
      className="fixed bottom-20 left-4 right-4 z-40 max-w-md rounded-2xl border border-border-warm bg-surface p-4 shadow-[var(--shadow-card)] md:bottom-6 md:left-20 md:right-auto"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5 text-xs leading-relaxed text-slate-text">
          <p className="font-semibold text-navy">Your privacy matters</p>
          <p>
            Brandly uses minimal essential cookies to keep forms smooth and
            remember your preferences. Read our{" "}
            <Link
              href="/privacy"
              className="font-medium text-navy underline underline-offset-2 hover:text-accent"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={() => dismiss("essential")}
          aria-label="Dismiss cookie notice"
          className="rounded-lg p-1 text-slate-muted hover:bg-surface-muted hover:text-navy cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => dismiss("accepted")}
          className="rounded-xl bg-btn-primary px-3.5 py-1.5 text-xs font-medium text-btn-primary-text transition-colors hover:bg-btn-primary-hover cursor-pointer"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => dismiss("essential")}
          className="rounded-xl border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-slate-text transition-colors hover:bg-surface-warm cursor-pointer"
        >
          Essential only
        </button>
      </div>
    </aside>
  );
}
