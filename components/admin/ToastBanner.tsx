"use client";

import { CheckCircle2, AlertCircle, X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ToastMessage {
  id: number;
  kind: "success" | "error";
  text: string;
}

export function ToastBanner({
  toast,
  onDismiss,
}: {
  toast: ToastMessage | null;
  onDismiss: () => void;
}) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-[var(--shadow-card)]",
        toast.kind === "success"
          ? "border-success/40 bg-surface text-navy dark:border-[#5AC99E]/40 dark:bg-[#131C2E] dark:text-[#F1EEE9]"
          : "border-error/40 bg-surface text-error dark:border-[#F08A8A]/40 dark:bg-[#131C2E] dark:text-[#F08A8A]"
      )}
    >
      {toast.kind === "success" ? (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-success dark:text-[#5AC99E]" />
      ) : (
        <AlertCircle className="h-4 w-4 shrink-0 text-error dark:text-[#F08A8A]" />
      )}
      <span>{toast.text}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 rounded-md p-1 text-slate-muted hover:text-navy cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
