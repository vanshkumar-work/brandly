"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border-warm bg-surface/95 px-4 py-2.5 backdrop-blur-md dark:border-[#22304A] dark:bg-[#131C2E]/95 md:hidden"
      role="region"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <Link
          href="/join"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-btn-primary px-3.5 py-3 text-[15px] font-medium text-btn-primary-text transition-colors hover:bg-btn-primary-hover sm:text-base"
        >
          <span>Join as Creator</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-whatsapp/70 bg-whatsapp px-3.5 py-3 text-[15px] font-semibold text-[#0B1220] transition-colors hover:bg-whatsapp-hover sm:px-4 sm:text-base"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
