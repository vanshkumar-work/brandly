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
    <section className="border-b border-border-warm bg-surface py-16 sm:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={whyChooseData.eyebrow}
            title={whyChooseData.title}
            subtitle={whyChooseData.subtitle}
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseData.items.map((feature, index) => {
            const Icon = featureIconMap[feature.iconName];
            return (
              <FadeIn key={feature.id} delay={index * 0.04}>
                <Card
                  interactive
                  className="h-full bg-surface-warm/50"
                >
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-warm bg-surface text-navy"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5 text-accent" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold leading-snug tracking-tight text-navy">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-text">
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
