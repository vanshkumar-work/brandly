import { trustLogosData } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";

export function TrustStrip() {
  return (
    <section
      aria-label={trustLogosData.heading}
      className="border-b border-border-warm bg-surface py-14 dark:border-[#22304A] dark:bg-[#0F172A] md:py-12"
    >
      <Container>
        <FadeIn>
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-slate-muted dark:text-[#A8B3C7]">
              {trustLogosData.heading}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:mt-7 md:grid-cols-3 lg:grid-cols-6">
            {trustLogosData.logos.map((brand) => (
              <div
                key={brand.id}
                className="flex flex-col items-center justify-center rounded-xl border border-border-warm/80 bg-surface-warm/60 px-4 py-5 text-center transition-colors hover:border-border-strong dark:border-[#22304A] dark:bg-[#131C2E] dark:hover:border-[#34496E] dark:hover:bg-[#1A2438] md:py-4"
              >
                <span className="text-base font-semibold tracking-normal text-navy/85 dark:text-[#F1EEE9]">
                  {brand.name}
                </span>
                <span className="mt-0.5 text-[11px] text-slate-muted dark:text-[#A8B3C7]">
                  {brand.category}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-4 text-center text-[11px] text-slate-muted dark:text-[#8794AB]">
            {trustLogosData.note}
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
