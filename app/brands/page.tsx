import type { Metadata } from "next";
import { Check, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { BrandEnquiryForm } from "@/components/forms/BrandEnquiryForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export const metadata: Metadata = {
  title: "For Brands — Partner With Us",
  description:
    "Launch vetted paid influencer campaigns, UGC sprints, and curated barter product seeding programs with Brandly.",
};

const brandHighlights = [
  "Curated creator shortlists delivered within 48 hours",
  "Audience-vetted talent across Fashion, Beauty, Tech, Food & more",
  "Flexible Paid, Barter, or Blended campaign execution",
  "Dedicated WhatsApp & email coordination from brief to wrap report",
];

export default function BrandsPage() {
  return (
    <section className="bg-bg py-14 md:py-16 lg:py-20">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="space-y-6 lg:col-span-5">
            <p className="inline-flex items-center rounded-full border border-border-warm bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-accent dark:border-[#22304A] dark:bg-[#131C2E]">
              For Brands &amp; Marketing Teams
            </p>

            <h1 className="font-heading text-3xl font-bold leading-[1.24] tracking-normal text-navy md:text-4xl md:leading-[1.16] md:tracking-tight lg:text-[2.55rem] lg:leading-[1.14]">
              Creator campaigns built for trust, craft, and measurable ROI.
            </h1>

            <p className="text-base leading-[1.7] text-slate-text md:leading-relaxed">
              Whether you&apos;re seeding 50 products to micro-creators or
              running a multi-tier paid launch, Brandly handles discovery,
              vetting, contracting, logistics, and performance reporting.
            </p>

            <ul className="space-y-3 pt-2">
              {brandHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-medium text-navy"
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent dark:bg-[#E08A6B]/14 dark:text-[#E08A6B]"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid gap-3 pt-2 sm:grid-cols-3 lg:grid-cols-1">
              <div className="flex items-center gap-3 rounded-2xl border border-border-warm bg-surface p-4 dark:border-[#22304A] dark:bg-[#131C2E]">
                <Clock className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-navy">48-Hour Shortlist</p>
                  <p className="text-xs text-slate-text">
                    Pre-checked availability &amp; commercial quotes
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-border-warm bg-surface p-4 dark:border-[#22304A] dark:bg-[#131C2E]">
                <ShieldCheck className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-navy">Zero Vanity Metrics</p>
                  <p className="text-xs text-slate-text">
                    Manual review of comments, saves &amp; audience fit
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-border-warm bg-surface p-4 dark:border-[#22304A] dark:bg-[#131C2E]">
                <Sparkles className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-navy">Paid + Barter Ready</p>
                  <p className="text-xs text-slate-text">
                    Run seeding waves alongside flagship paid creators
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border-warm bg-surface-warm p-5 dark:border-[#22304A] dark:bg-[#0F172A]">
              <p className="text-sm font-semibold text-navy">
                Prefer a quick chat before filling out the brief?
              </p>
              <p className="mt-1 text-xs text-slate-text">
                Message our brand partnerships desk directly on WhatsApp.
              </p>
              <div className="mt-3.5">
                <ButtonLink
                  href={getWhatsAppUrl(
                    "Hi Brandly, we're exploring a creator campaign for our brand and would like to chat."
                  )}
                  variant="whatsapp"
                  size="sm"
                  external
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Message Partnerships Desk</span>
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7">
            <BrandEnquiryForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
