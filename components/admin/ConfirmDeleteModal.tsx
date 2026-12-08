"use client";

import { useEffect } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ConfirmDeleteModal({
  open,
  title,
  description,
  deleting,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  description: string;
  deleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !deleting) {
        onCancel();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, deleting, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
    >
      <div
        className="fixed inset-0 bg-black/60"
        aria-hidden="true"
        onClick={() => !deleting && onCancel()}
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-border-warm bg-surface p-6 shadow-[var(--shadow-card)] dark:border-[#22304A] dark:bg-[#131C2E]">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-error-soft text-error dark:bg-[#F08A8A]/14 dark:text-[#F08A8A]">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="confirm-delete-title"
              className="font-heading text-lg font-bold text-navy"
            >
              {title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-text">
              {description}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancel
          </Button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-error bg-error px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 disabled:opacity-60 dark:border-[#F08A8A] dark:bg-[#F08A8A] dark:text-[#0B1220] dark:font-semibold cursor-pointer"
          >
            {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{deleting ? "Deleting..." : "Confirm Delete"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
