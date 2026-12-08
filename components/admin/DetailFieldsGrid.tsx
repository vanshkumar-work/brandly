import type { ReactNode } from "react";

export function DetailFieldsGrid({
  items,
}: {
  items: Array<{ label: string; value: ReactNode; fullWidth?: boolean }>;
}) {
  return (
    <dl className="grid gap-3.5 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.label}
          className={item.fullWidth ? "sm:col-span-2" : undefined}
        >
          <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-muted">
            {item.label}
          </dt>
          <dd className="mt-1 break-words text-sm text-navy">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
