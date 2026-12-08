import { cn } from "@/lib/cn";

const statusStyles: Record<string, string> = {
  new: "border-accent/35 bg-accent-soft text-accent dark:border-[#E08A6B]/40 dark:bg-[#E08A6B]/14 dark:text-[#E08A6B]",
  read: "border-border-strong bg-surface-muted text-slate-text dark:border-[#34496E] dark:bg-[#1A2438] dark:text-[#A8B3C7]",
  contacted:
    "border-border-strong bg-surface-warm text-navy dark:border-[#34496E] dark:bg-[#1A2438] dark:text-[#F1EEE9]",
  shortlisted:
    "border-success/35 bg-success-soft text-success dark:border-[#5AC99E]/40 dark:bg-[#5AC99E]/14 dark:text-[#5AC99E]",
  replied:
    "border-success/35 bg-success-soft text-success dark:border-[#5AC99E]/40 dark:bg-[#5AC99E]/14 dark:text-[#5AC99E]",
  rejected:
    "border-error/35 bg-error-soft text-error dark:border-[#F08A8A]/40 dark:bg-[#F08A8A]/14 dark:text-[#F08A8A]",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize",
        statusStyles[status] ??
          "border-border-warm bg-surface-muted text-slate-text dark:border-[#22304A] dark:bg-[#1A2438]"
      )}
    >
      {status}
    </span>
  );
}
