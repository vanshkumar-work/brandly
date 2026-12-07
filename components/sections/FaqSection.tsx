"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqData } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/cn";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqData.items[0].id);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="border-b border-border-warm bg-surface-warm py-16 md:py-24"
    >
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={faqData.eyebrow}
            title={faqData.title}
            subtitle={faqData.subtitle}
          />
        </FadeIn>

        <div className="mx-auto mt-10 max-w-3xl space-y-4 md:mt-12 md:space-y-3.5">
          {faqData.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <FadeIn key={item.id} delay={idx * 0.03}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-[var(--shadow-soft)] transition-colors dark:border-[#22304A] dark:bg-[#131C2E]",
                    isOpen && "dark:border-[#34496E] dark:bg-[#172236]"
                  )}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-surface-warm/60 dark:hover:bg-[#1A2438] md:min-h-0 md:px-6 cursor-pointer"
                    >
                      <span className="font-heading text-lg font-bold leading-snug tracking-normal text-navy md:tracking-tight">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-slate-muted transition-transform duration-200 dark:text-[#A8B3C7]",
                          isOpen && "rotate-180 text-navy dark:text-[#E08A6B]"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-border-warm/80 px-5 pb-5 pt-4 text-base leading-relaxed text-slate-text dark:border-[#22304A] md:px-6 md:text-sm">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
