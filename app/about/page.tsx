import type { Metadata } from "next";
import { ArrowRight, Compass, HeartHandshake, Sparkles, Target } from "lucide-react";
import { aboutPageData } from "@/data/about";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Brandly's mission, values, and team connecting consumer brands with vetted creators for paid and barter collaborations.",
};

const valueIcons = [Target, Sparkles, HeartHandshake, Compass];

export default function AboutPage() {
  return (
    <>
      {/* Hero / Story */}
      <section className="border-b border-border-warm bg-bg py-16 md:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <FadeIn className="lg:col-span-7">
              <p className="inline-flex items-center rounded-full border border-border-warm bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-accent">
                {aboutPageData.eyebrow}
              </p>
              <h1 className="mt-4 font-heading text-3xl font-bold leading-[1.24] tracking-normal text-navy md:text-4xl md:leading-[1.16] md:tracking-tight lg:text-[2.7rem] lg:leading-[1.14]">
                {aboutPageData.title}
              </h1>
              <p className="mt-4 text-base font-normal leading-[1.7] text-slate-text md:text-lg md:leading-[1.65]">
                {aboutPageData.subtitle}
              </p>

              <div className="mt-7 space-y-4 text-base font-normal leading-[1.7] text-slate-text">
                {aboutPageData.story.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-5">
              <PlaceholderMedia
                label="About Brandly — Studio / Agency Culture Photo Placeholder"
                aspect="portrait"
                variant="editorial"
              />
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-border-warm bg-surface py-16 md:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            <FadeIn>
              <Card padding="lg" className="h-full bg-surface-warm">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-accent">
                  Purpose
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy">
                  {aboutPageData.mission.title}
                </h2>
                <p className="mt-3 text-base font-normal leading-[1.65] text-slate-text">
                  {aboutPageData.mission.body}
                </p>
              </Card>
            </FadeIn>

            <FadeIn delay={0.08}>
              <Card padding="lg" className="h-full border-panel-dark-border bg-panel-dark text-white">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-accent">
                  Direction
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white">
                  {aboutPageData.vision.title}
                </h2>
                <p className="mt-3 text-base font-normal leading-[1.65] text-white/80">
                  {aboutPageData.vision.body}
                </p>
              </Card>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="border-b border-border-warm bg-bg py-16 md:py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Our Values"
              title="Principles behind every match we make"
            />
          </FadeIn>

          <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {aboutPageData.values.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <FadeIn key={val.title} delay={idx * 0.05}>
                  <Card className="h-full">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-navy">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-text">
                      {val.description}
                    </p>
                  </Card>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Team Section (Placeholders) */}
      <section className="border-b border-border-warm bg-surface-warm py-16 md:py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="The Team"
              title="Meet the people behind Brandly"
              subtitle="Placeholder leadership and operations profiles — swap with your real team photos and bios."
            />
          </FadeIn>

          <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {aboutPageData.team.map((member, idx) => (
              <FadeIn key={member.id} delay={idx * 0.05}>
                <Card padding="none" className="h-full overflow-hidden">
                  <div className="p-4 pb-0">
                    <PlaceholderMedia
                      label={member.placeholderTag}
                      aspect="square"
                      variant="portrait"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-bold tracking-tight text-navy">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-accent">
                      {member.role}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-text">
                      {member.bio}
                    </p>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* Bottom CTA */}
      <section className="bg-bg py-14 sm:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border-warm bg-surface p-8 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                Want to collaborate with us?
              </h2>
              <p className="mt-2 text-sm text-slate-text sm:text-base">
                Join our vetted creator roster or submit a brand campaign brief.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/join" variant="primary" size="md">
                <span>Join as Creator</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/brands" variant="secondary" size="md">
                <span>Partner as Brand</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
