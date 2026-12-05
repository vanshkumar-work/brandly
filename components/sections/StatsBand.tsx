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
      className="rounded-2xl border border-white/12 bg-white/5 p-6 text-center sm:text-left"
    >
      <p className="font-heading text-3xl font-bold tabular-nums tracking-tight text-white sm:text-4xl">
        <span>{shownValue.toLocaleString("en-US")}</span>
        <span className="text-accent">{item.suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-white/95">{item.label}</p>
      <p className="mt-1 text-xs text-white/65">{item.helperText}</p>
    </div>
  );
}

export function StatsBand() {
  return (
    <section
      aria-label="Agency impact metrics"
      className="border-y border-panel-dark-border bg-panel-dark py-14 text-white sm:py-16"
    >
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {statsData.map((stat) => (
            <AnimatedCounter key={stat.id} item={stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
