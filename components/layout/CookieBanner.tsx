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
      className="fixed bottom-[156px] left-5 right-5 z-40 max-w-md rounded-2xl border border-border-warm bg-surface p-5 shadow-[var(--shadow-card)] dark:border-[#22304A] dark:bg-[#131C2E] md:bottom-6 md:left-20 md:right-auto md:p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5 text-sm leading-relaxed text-slate-text md:text-xs">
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
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-muted hover:bg-surface-muted hover:text-navy md:h-auto md:w-auto md:p-1 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4 flex items-center gap-2.5 md:mt-3 md:gap-2">
        <button
          type="button"
          onClick={() => dismiss("accepted")}
          className="min-h-11 rounded-xl bg-btn-primary px-4 py-2 text-sm font-medium text-btn-primary-text transition-colors hover:bg-btn-primary-hover md:min-h-0 md:px-3.5 md:py-1.5 md:text-xs cursor-pointer"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => dismiss("essential")}
          className="min-h-11 rounded-xl border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-slate-text transition-colors hover:bg-surface-warm dark:border-[#22304A] dark:bg-transparent dark:text-[#F1EEE9] dark:hover:border-[#3B5178] dark:hover:bg-[#1A2438]/60 md:min-h-0 md:px-3.5 md:py-1.5 md:text-xs cursor-pointer"
        >
          Essential only
        </button>
      </div>
    </aside>
  );
}
