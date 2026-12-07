"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { statsData, type StatItem } from "@/data/stats";
import { Container } from "@/components/ui/Container";

function AnimatedCounter({ item }: { item: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    let frameId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * item.value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, item.value, prefersReducedMotion]);

  const shownValue = prefersReducedMotion ? item.value : displayValue;

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/12 bg-white/5 p-5 text-center dark:border-[#22304A] dark:bg-[#131C2E] md:p-6 md:text-left"
    >
      <p className="font-heading text-2xl font-bold tabular-nums tracking-normal text-white dark:text-[#F1EEE9] sm:text-3xl md:tracking-tight lg:text-4xl">
        <span>{shownValue.toLocaleString("en-US")}</span>
        <span className="text-accent">{item.suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-white/95 dark:text-[#F1EEE9]">{item.label}</p>
      <p className="mt-1 text-xs leading-relaxed text-white/65 dark:text-[#A8B3C7]">{item.helperText}</p>
    </div>
  );
}

export function StatsBand() {
  return (
    <section
      aria-label="Agency impact metrics"
      className="border-y border-panel-dark-border bg-panel-dark py-14 text-white md:py-16"
    >
      <Container>
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {statsData.map((stat) => (
            <AnimatedCounter key={stat.id} item={stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
