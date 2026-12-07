import {
  BadgeIndianRupee,
  ClipboardCheck,
  Compass,
  Gift,
  Video,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { servicesData, type ServiceItem } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/cn";

const iconMap: Record<ServiceItem["iconName"], typeof BadgeIndianRupee> = {
  BadgeIndianRupee,
  Gift,
  ClipboardCheck,
  Video,
  Compass,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-border-warm bg-surface-warm py-16 md:py-24"
    >
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={servicesData.eyebrow}
            title={servicesData.title}
            subtitle={servicesData.subtitle}
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-6">
          {servicesData.items.map((service, index) => {
            const Icon = iconMap[service.iconName];
            const spanClass =
              index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <FadeIn
                key={service.id}
                delay={index * 0.05}
                className={cn(spanClass)}
              >
                <Card interactive className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent dark:border dark:border-[#E08A6B]/20"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-slate-text dark:border dark:border-[#22304A] dark:bg-[#0F172A] dark:text-[#A8B3C7]">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-bold leading-snug tracking-normal text-navy md:tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-slate-text md:text-sm">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border-warm/80 pt-4">
                    <Link
                      href="/brands"
                      className="inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-navy transition-colors hover:text-accent md:min-h-0 md:text-sm"
                    >
                      <span>Plan a campaign</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
