import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { heroData } from "@/data/home";
import { HERO_IMAGE, WHATSAPP_COMMUNITY_LINK } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border-warm bg-bg pt-7 pb-14 md:pt-9 md:pb-14 lg:pt-9 lg:pb-16">
      <Container>
        <div className="grid items-start lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <FadeIn className="lg:col-span-6">
            {/* Large brand heading block */}
            <div className="mb-5 md:mb-6 lg:mb-7">
              <p className="font-heading text-5xl font-extrabold leading-none tracking-normal text-navy md:text-6xl md:tracking-tight lg:text-7xl xl:text-8xl">
                {heroData.brandName}
                <span className="text-accent" aria-hidden="true">
                  .
                </span>
              </p>
              <p className="mt-3 text-sm font-medium uppercase tracking-[0.12em] text-accent md:text-base md:tracking-[0.14em]">
                {heroData.tagline}
              </p>
            </div>

            <h1 className="font-heading text-3xl font-bold leading-[1.25] tracking-normal text-navy md:text-[clamp(1.75rem,3.2vw,2.75rem)] md:leading-[1.2] md:tracking-tight">
              {heroData.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base font-normal leading-[1.7] text-slate-text md:text-lg md:leading-[1.65]">
              {heroData.subtext}
            </p>

            <div className="mt-7 flex flex-col gap-3 md:flex-row md:items-center md:gap-3.5">
              <ButtonLink
                href={heroData.primaryCta.href}
                variant="primary"
                size="lg"
                className="w-full md:w-auto"
              >
                <span>{heroData.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href={heroData.secondaryCta.href}
                variant="secondary"
                size="lg"
                className="w-full md:w-auto"
              >
                <span>{heroData.secondaryCta.label}</span>
              </ButtonLink>
            </div>

            <div className="mt-7 border-t border-border-warm pt-5">
              <a
                href={WHATSAPP_COMMUNITY_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 py-1 text-base font-medium leading-relaxed text-navy underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent md:min-h-0 md:py-0 md:text-sm"
              >
                <Users className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                <span>Creators: Join our WhatsApp Community for brief drops</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </FadeIn>

          {/* Right editorial showcase visual */}
          <FadeIn delay={0.12} className="mt-10 lg:col-span-6 lg:mt-0">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="rounded-3xl border border-border-warm bg-surface p-3 shadow-[var(--shadow-card)] dark:border-[#22304A] dark:bg-[#131C2E] md:p-6">
                <div className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl border border-border-warm bg-surface-muted dark:border-[#22304A]">
                  <Image
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    fill
                    priority
                    placeholder="blur"
                    blurDataURL={HERO_IMAGE.blurDataURL}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[50%_18%] dark:brightness-90"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-transparent transition-colors dark:bg-black/10"
                    aria-hidden="true"
                  />
                </div>

                {/* Clean campaign pairing summary row below visual */}
                <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-3">
                  <div className="rounded-2xl border border-border-warm bg-surface-warm p-5 transition-colors dark:border-[#22304A] dark:bg-[#0F172A] dark:hover:border-[#2F4264] md:p-4">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-accent">
                      Sample Match • Paid
                    </p>
                    <p className="mt-1 font-heading text-base font-bold tracking-normal text-navy md:tracking-tight">
                      Skincare Launch Reels
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-text md:text-xs">
                      18 vetted beauty creators • 4.7% avg engagement
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border-warm bg-surface-warm p-5 transition-colors dark:border-[#22304A] dark:bg-[#0F172A] dark:hover:border-[#2F4264] md:p-4">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-navy">
                      Sample Match • Barter
                    </p>
                    <p className="mt-1 font-heading text-base font-bold tracking-normal text-navy md:tracking-tight">
                      Product Seeding Cohort
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-text md:text-xs">
                      35 micro creators • Curated kit + honest reviews
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-warm/80 bg-bg px-4 py-3 text-sm text-slate-text dark:border-[#22304A] dark:bg-[#0B1220] md:mt-3 md:py-2.5 md:text-xs">
                  <span>Need a custom creator shortlist?</span>
                  <Link
                    href="/brands"
                    className="font-semibold text-navy hover:text-accent"
                  >
                    Request within 48h &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
