import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { aboutPreviewData } from "@/data/home";
import { ABOUT_IMAGE } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function AboutPreview() {
  return (
    <section className="border-b border-border-warm bg-bg py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <FadeIn className="lg:col-span-5">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border-warm bg-surface-muted shadow-[var(--shadow-card)] dark:border-[#22304A]">
              <Image
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                fill
                placeholder="blur"
                blurDataURL={ABOUT_IMAGE.blurDataURL}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center dark:brightness-90"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-transparent transition-colors dark:bg-black/10"
                aria-hidden="true"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow={aboutPreviewData.eyebrow}
              title={aboutPreviewData.title}
            />

            <div className="mt-8 space-y-4 text-base leading-[1.7] text-slate-text md:mt-6 md:leading-relaxed">
              {aboutPreviewData.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-7 space-y-3.5 md:mt-6 md:space-y-3">
              {aboutPreviewData.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base font-medium leading-relaxed text-navy md:text-sm"
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <ButtonLink
                href={aboutPreviewData.ctaHref}
                variant="secondary"
                size="md"
              >
                <span>{aboutPreviewData.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
