import { ArrowUpRight, Users } from "lucide-react";
import { WHATSAPP_COMMUNITY_LINK } from "@/config/site";
import { cn } from "@/lib/cn";

interface WhatsAppCommunityCardProps {
  variant?: "card" | "compact" | "button";
  inverted?: boolean;
  className?: string;
}

export function WhatsAppCommunityCard({
  variant = "card",
  inverted = false,
  className,
}: WhatsAppCommunityCardProps) {
  if (variant === "button") {
    return (
      <a
        href={WHATSAPP_COMMUNITY_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy",
          inverted
            ? "border-white/25 bg-white/10 text-white hover:bg-white/15"
            : "border-whatsapp/60 bg-whatsapp/15 text-navy hover:bg-whatsapp/25 dark:border-[#25D366]/50 dark:bg-[#25D366]/15 dark:text-[#F1EEE9] dark:hover:bg-[#25D366]/25",
          className
        )}
      >
        <Users className="h-4 w-4 shrink-0 text-whatsapp" aria-hidden="true" />
        <span>Join our WhatsApp Community</span>
        <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
      </a>
    );
  }

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "rounded-2xl border p-5",
          inverted
            ? "border-white/15 bg-white/5 text-white"
            : "border-border-warm bg-surface text-navy shadow-[var(--shadow-soft)]",
          className
        )}
      >
        <div className="flex items-start gap-3">
          <span
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-whatsapp/20 text-whatsapp"
            aria-hidden="true"
          >
            <Users className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-base font-semibold md:text-sm">Creator WhatsApp Community</p>
            <p
              className={cn(
                "mt-1 text-sm leading-relaxed md:mt-0.5 md:text-xs",
                inverted ? "text-white/75" : "text-slate-text"
              )}
            >
              Weekly paid & barter brief drops, casting calls, and creator tips.
            </p>
            <a
              href={WHATSAPP_COMMUNITY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "mt-2.5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline md:min-h-0 md:text-xs",
                inverted ? "text-whatsapp" : "text-navy"
              )}
            >
              <span>Join our WhatsApp Community</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-border-warm bg-surface p-5 shadow-[var(--shadow-soft)] dark:border-[#22304A] dark:bg-[#131C2E] md:p-6",
        className
      )}
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex items-start gap-3.5">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-whatsapp/18 text-navy"
            aria-hidden="true"
          >
            <Users className="h-5 w-5 text-success" />
          </span>
          <div>
            <h3 className="font-heading text-lg font-bold tracking-normal text-navy md:tracking-tight">
              Join our WhatsApp Community
            </h3>
            <p className="mt-1 text-base leading-relaxed text-slate-text md:text-sm">
              Get early access to curated paid & barter campaign drops and connect
              with fellow vetted creators.
            </p>
          </div>
        </div>
        <a
          href={WHATSAPP_COMMUNITY_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-whatsapp/70 bg-whatsapp px-6 py-3.5 text-base font-semibold text-[#0B1220] transition-colors hover:bg-whatsapp-hover md:min-h-0 md:w-auto md:px-5 md:py-2.5 md:text-sm"
        >
          <span>Join Community</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
