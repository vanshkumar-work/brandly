import { ArrowRight } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WhatsAppCommunityCard } from "@/components/layout/WhatsAppCommunityCard";

export function FinalCtaSection() {
  return (
    <section className="bg-bg py-16 sm:py-24">
      <Container>
        <FadeIn>
          <div className="rounded-3xl border border-border-warm bg-surface p-8 shadow-[var(--shadow-card)] sm:p-12 lg:p-14">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-5 inline-flex items-center rounded-full border border-border-strong/75 bg-surface-warm px-5 py-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-accent shadow-[0_1px_4px_rgba(15,27,51,0.04)] sm:mb-6 sm:px-6 sm:py-2.5 sm:text-sm">
                Let&apos;s Collaborate
              </p>
              <h2 className="font-heading text-3xl font-bold leading-[1.18] tracking-tight text-navy sm:text-4xl lg:text-[2.5rem] lg:leading-[1.16]">
                Ready to grow with Brandly?
              </h2>
              <p className="mt-4 text-base font-normal leading-[1.65] text-slate-text sm:text-lg">
                Whether you&apos;re a creator looking for brand deals and curated
                barter products, or a marketing team launching your next creator
                campaign, we&apos;d love to hear from you.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <ButtonLink href="/join" variant="primary" size="lg">
                  <span>Join as Creator</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                <ButtonLink
                  href={getWhatsAppUrl()}
                  variant="whatsapp"
                  size="lg"
                  external
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Message on WhatsApp</span>
                </ButtonLink>

                <ButtonLink href="/brands" variant="secondary" size="lg">
                  <span>Partner as a Brand</span>
                </ButtonLink>
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-3xl">
              <WhatsAppCommunityCard variant="card" />
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
