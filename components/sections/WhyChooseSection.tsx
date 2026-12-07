import {
  BarChart3,
  Clock,
  Handshake,
  MessageSquareHeart,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { whyChooseData, type FeatureItem } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";

const featureIconMap: Record<FeatureItem["iconName"], typeof ShieldCheck> = {
  ShieldCheck,
  Receipt,
  Clock,
  BarChart3,
  Handshake,
  MessageSquareHeart,
};

export function WhyChooseSection() {
  return (
    <section className="border-b border-border-warm bg-surface py-16 dark:border-[#22304A] dark:bg-[#0F172A] md:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={whyChooseData.eyebrow}
            title={whyChooseData.title}
            subtitle={whyChooseData.subtitle}
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {whyChooseData.items.map((feature, index) => {
            const Icon = featureIconMap[feature.iconName];
            return (
              <FadeIn key={feature.id} delay={index * 0.04}>
                <Card
                  interactive
                  className="h-full bg-surface-warm/50 dark:bg-[#131C2E]"
                >
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-warm bg-surface text-navy dark:border-[#E08A6B]/20 dark:bg-accent-soft"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5 text-accent" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold leading-snug tracking-normal text-navy md:tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-text md:text-sm">
                    {feature.description}
                  </p>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
