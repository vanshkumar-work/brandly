"use client";

import { getWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <div className="group fixed bottom-[88px] right-4 z-40 md:bottom-6 md:right-6">
      {/* Subtle tooltip on hover */}
      <span
        role="tooltip"
        className="pointer-events-none absolute right-14 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-lg border border-panel-dark-border bg-panel-dark px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 md:block"
      >
        Message us
      </span>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message us on WhatsApp"
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-black/15 bg-whatsapp text-[#0B1220] shadow-md transition-transform duration-200 hover:scale-[1.03] hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:h-12 md:w-12"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
