import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

interface PlaceholderMediaProps {
  label: string;
  aspect?: "landscape" | "portrait" | "square" | "wide";
  variant?: "editorial" | "portrait" | "campaign";
  className?: string;
}

const aspectClasses = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  wide: "aspect-[16/10]",
};

/**
 * Neutral editorial placeholder frame.
 * Swap this component with next/image once your real studio or campaign photography is ready.
 */
export function PlaceholderMedia({
  label,
  aspect = "landscape",
  variant = "editorial",
  className,
}: PlaceholderMediaProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border-warm bg-surface-muted",
        aspectClasses[aspect],
        className
      )}
      role="img"
      aria-label={label}
    >
      {/* Subtle architectural / editorial shapes driven by theme CSS variables */}
      <svg
        viewBox="0 0 400 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover opacity-90"
        aria-hidden="true"
      >
        <rect width="400" height="320" style={{ fill: "var(--brand-media-bg)" }} />
        {variant === "portrait" ? (
          <>
            <circle cx="200" cy="118" r="46" style={{ fill: "var(--brand-media-shape-2)" }} />
            <path
              d="M116 276C116 226 154 190 200 190C246 190 284 226 284 276"
              style={{ fill: "var(--brand-media-shape-1)" }}
            />
            <rect
              x="28"
              y="24"
              width="344"
              height="272"
              rx="16"
              style={{ stroke: "var(--brand-media-stroke)" }}
              strokeDasharray="4 4"
            />
          </>
        ) : variant === "campaign" ? (
          <>
            <rect x="34" y="34" width="190" height="252" rx="14" style={{ fill: "var(--brand-media-shape-1)" }} />
            <rect x="242" y="34" width="124" height="118" rx="14" style={{ fill: "var(--brand-media-shape-2)" }} />
            <rect x="242" y="168" width="124" height="118" rx="14" style={{ fill: "var(--brand-accent)", fillOpacity: 0.16 }} />
            <circle cx="129" cy="136" r="42" style={{ fill: "var(--brand-heading)", fillOpacity: 0.1 }} />
          </>
        ) : (
          <>
            <rect x="32" y="40" width="210" height="240" rx="14" style={{ fill: "var(--brand-media-shape-1)" }} />
            <circle cx="290" cy="126" r="64" style={{ fill: "var(--brand-accent)", fillOpacity: 0.16 }} />
            <rect x="190" y="164" width="170" height="112" rx="14" style={{ fill: "var(--brand-heading)", fillOpacity: 0.1 }} />
          </>
        )}
      </svg>

      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-border-warm/90 bg-surface/92 px-3 py-2 backdrop-blur-xs">
        <div className="flex items-center gap-2 text-xs font-medium text-navy">
          <ImageIcon className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
          <span className="truncate">{label}</span>
        </div>
        <span className="shrink-0 rounded-md bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-muted">
          Replace
        </span>
      </div>
    </div>
  );
}
