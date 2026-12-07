import Link from "next/link";
import {
  Baby,
  Coffee,
  Cpu,
  Dumbbell,
  Gamepad2,
  Plane,
  Shirt,
  Sparkles,
  Utensils,
  ArrowUpRight,
} from "lucide-react";
import { categoriesData, type CategoryItem } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

const categoryIcons: Record<CategoryItem["iconName"], typeof Shirt> = {
  Shirt,
  Sparkles,
  Utensils,
  Cpu,
  Dumbbell,
  Plane,
  Coffee,
  Baby,
  Gamepad2,
};

export function CategoriesSection() {
  return (
    <section className="border-b border-border-warm bg-bg py-16 md:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={categoriesData.eyebrow}
            title={categoriesData.title}
            subtitle={categoriesData.subtitle}
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {categoriesData.items.map((cat, index) => {
            const Icon = categoryIcons[cat.iconName];
            return (
              <FadeIn key={cat.id} delay={index * 0.03}>
                <Link
                  href={`/join?niche=${encodeURIComponent(cat.name)}`}
                  className="group flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-border-warm bg-surface p-5 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-[var(--shadow-card)] dark:border-[#22304A] dark:bg-[#131C2E] dark:hover:border-[#34496E] dark:hover:bg-[#1A2438]"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-navy transition-colors group-hover:bg-accent-soft group-hover:text-accent dark:border dark:border-[#E08A6B]/20 dark:bg-accent-soft dark:text-accent"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-bold tracking-normal text-navy md:tracking-tight">
                        {cat.name}
                      </h3>
                      <p className="text-sm text-slate-text md:text-xs">{cat.subtitle}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-slate-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-navy dark:text-[#A8B3C7] dark:group-hover:text-[#F1EEE9]"
                    aria-hidden="true"
                  />
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
