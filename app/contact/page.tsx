import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WhatsAppCommunityCard } from "@/components/layout/WhatsAppCommunityCard";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Brandly for brand campaigns, creator support, press enquiries, or WhatsApp partnership chats.",
};

export default function ContactPage() {
  return (
    <section className="bg-bg py-14 md:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center rounded-full border border-border-warm bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-accent dark:border-[#22304A] dark:bg-[#131C2E]">
            Contact Brandly
          </p>
          <h1 className="mt-4 font-heading text-3xl font-bold leading-[1.24] tracking-normal text-navy md:text-4xl md:leading-[1.16] md:tracking-tight lg:text-[2.55rem]">
            We&apos;d love to hear from you
          </h1>
          <p className="mt-4 text-base leading-[1.7] text-slate-text md:mt-3 md:leading-relaxed">
            Have a question about creator onboarding, campaign pricing, or
            press partnerships? Reach us via form, email, or WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Contact info panel */}
          <div className="space-y-5 lg:col-span-5">
            <Card padding="lg" className="space-y-6">
              <h2 className="font-heading text-xl font-bold tracking-tight text-navy">
                Agency Contact Details
              </h2>

              <ul className="space-y-4 text-sm text-slate-text">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">General &amp; Brand Enquiries</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="hover:text-navy hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                    <p className="mt-1 text-xs text-slate-muted">
                      Creator Support:{" "}
                      <a
                        href={`mailto:${siteConfig.creatorSupportEmail}`}
                        className="underline hover:text-navy"
                      >
                        {siteConfig.creatorSupportEmail}
                      </a>
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">Phone &amp; WhatsApp</p>
                    <p>{siteConfig.phone}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">Office Address</p>
                    <p>{siteConfig.address.line1}</p>
                    <p>{siteConfig.address.line2}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">Working Hours</p>
                    <p>{siteConfig.address.hours}</p>
                  </div>
                </li>
              </ul>

              <div className="border-t border-border-warm pt-5 dark:border-[#22304A]">
                <ButtonLink
                  href={getWhatsAppUrl()}
                  variant="whatsapp"
                  size="md"
                  external
                  className="w-full"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Message us on WhatsApp</span>
                </ButtonLink>
              </div>
            </Card>

            <WhatsAppCommunityCard variant="compact" />
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
