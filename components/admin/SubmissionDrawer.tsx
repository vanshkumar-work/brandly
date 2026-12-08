"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Loader2, Save, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ConfirmDeleteModal } from "@/components/admin/ConfirmDeleteModal";

interface SubmissionDrawerProps {
  open: boolean;
  title: string;
  subtitle: string;
  status: string;
  statusOptions: readonly string[];
  notes: string | null;
  deleteLabel: string;
  onClose: () => void;
  onStatusChange: (nextStatus: string) => Promise<void>;
  onSaveNotes: (nextNotes: string) => Promise<void>;
  onDelete: () => Promise<void>;
  actions?: ReactNode;
  children: ReactNode;
}

export function SubmissionDrawer(props: SubmissionDrawerProps) {
  if (!props.open) return null;
  return (
    <SubmissionDrawerContent
      key={`${props.title}::${props.subtitle}::${props.notes ?? ""}`}
      {...props}
    />
  );
}

function SubmissionDrawerContent({
  title,
  subtitle,
  status,
  statusOptions,
  notes,
  deleteLabel,
  onClose,
  onStatusChange,
  onSaveNotes,
  onDelete,
  actions,
  children,
}: SubmissionDrawerProps) {
  const [draftNotes, setDraftNotes] = useState(notes ?? "");
  const [savingStatus, setSavingStatus] = useState(false);
  const [savingNotes, setSavingNotes] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !confirmOpen && !deleting) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [confirmOpen, deleting, onClose]);

  async function handleStatusSelect(nextStatus: string) {
    setSavingStatus(true);
    try {
      await onStatusChange(nextStatus);
    } finally {
      setSavingStatus(false);
    }
  }

  async function handleSaveNotesClick() {
    setSavingNotes(true);
    try {
      await onSaveNotes(draftNotes);
    } finally {
      setSavingNotes(false);
    }
  }

  async function handleConfirmDelete() {
    setDeleting(true);
    try {
      await onDelete();
      setConfirmOpen(false);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      <div
        className="fixed inset-0 bg-black/55"
        aria-hidden="true"
        onClick={onClose}
      />

      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-border-warm bg-surface shadow-2xl dark:border-[#22304A] dark:bg-[#131C2E]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border-warm px-5 py-4 dark:border-[#22304A] sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="drawer-title"
                className="truncate font-heading text-xl font-bold text-navy"
              >
                {title}
              </h2>
              <StatusBadge status={status} />
            </div>
            <p className="mt-0.5 truncate text-xs text-slate-muted">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail panel"
            className="rounded-xl border border-border-warm p-2 text-slate-muted hover:text-navy dark:border-[#22304A] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Quick status + external links */}
          <div className="space-y-3 rounded-2xl border border-border-warm bg-bg p-4 dark:border-[#22304A] dark:bg-[#0F172A]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label
                htmlFor="drawer-status-select"
                className="text-xs font-semibold uppercase tracking-wider text-slate-muted"
              >
                Status
              </label>
              <div className="flex items-center gap-2">
                {savingStatus && (
                  <Loader2 className="h-4 w-4 animate-spin text-accent" />
                )}
                <select
                  id="drawer-status-select"
                  value={status}
                  disabled={savingStatus}
                  onChange={(e) => void handleStatusSelect(e.target.value)}
                  className="min-h-10 rounded-xl border border-border-strong bg-surface px-3 py-1.5 text-sm font-medium capitalize text-navy focus:border-navy focus:outline-none dark:border-[#22304A] dark:bg-[#131C2E] dark:text-[#F1EEE9] dark:focus:border-[#E08A6B] cursor-pointer"
                >
                  {statusOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {actions && (
              <div className="flex flex-wrap gap-2 border-t border-border-warm pt-3 dark:border-[#22304A]">
                {actions}
              </div>
            )}
          </div>

          {/* Fields */}
          {children}

          {/* Notes */}
          <div className="space-y-2.5 rounded-2xl border border-border-warm bg-bg p-4 dark:border-[#22304A] dark:bg-[#0F172A]">
            <label
              htmlFor="drawer-notes"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-muted"
            >
              Internal Notes
            </label>
            <textarea
              id="drawer-notes"
              rows={4}
              maxLength={2000}
              value={draftNotes}
              onChange={(e) => setDraftNotes(e.target.value)}
              placeholder="Add team notes, payout terms, or follow-up dates..."
              className="w-full rounded-xl border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-muted/70 focus:border-navy focus:outline-none dark:border-[#22304A] dark:bg-[#131C2E] dark:text-[#F1EEE9] dark:placeholder:text-[#7C8AA3] dark:focus:border-[#E08A6B]"
            />
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-muted">
                {draftNotes.length}/2000
              </span>
              <Button
                type="button"
                variant="primary"
                size="sm"
                disabled={savingNotes}
                onClick={() => void handleSaveNotesClick()}
              >
                {savingNotes ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                <span>{savingNotes ? "Saving..." : "Save Notes"}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Footer with Delete */}
        <div className="flex items-center justify-between border-t border-border-warm px-5 py-3.5 dark:border-[#22304A] sm:px-6">
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-error/30 bg-error-soft px-3.5 py-2 text-xs font-semibold text-error transition-colors hover:bg-error hover:text-white dark:border-[#F08A8A]/40 dark:bg-[#F08A8A]/14 dark:text-[#F08A8A] dark:hover:bg-[#F08A8A] dark:hover:text-[#0B1220] cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Delete Record</span>
          </button>
          <Button type="button" variant="secondary" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </aside>

      <ConfirmDeleteModal
        open={confirmOpen}
        title={`Delete ${deleteLabel}?`}
        description="This permanently removes the submission from Supabase Postgres and cannot be undone."
        deleting={deleting}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
}
