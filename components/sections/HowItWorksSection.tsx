"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Briefcase, UserCheck } from "lucide-react";
import { howItWorksData } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/cn";

type AudienceTab = "brands" | "creators";

export function HowItWorksSection() {
  const [activeTab, setActiveTab] = useState<AudienceTab>("brands");
  const prefersReducedMotion = useReducedMotion();

  const steps =
    activeTab === "brands" ? howItWorksData.brands : howItWorksData.creators;

  return (
    <section
      id="for-creators"
      className="border-b border-border-warm bg-bg py-16 sm:py-24"
    >
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={howItWorksData.eyebrow}
            title={howItWorksData.title}
            subtitle={howItWorksData.subtitle}
          />

          {/* Accessible segmented toggle */}
          <div className="mt-9 flex justify-center">
            <div
              role="tablist"
              aria-label="Workflow perspective"
              className="inline-flex rounded-2xl border border-border-warm bg-surface p-1.5 shadow-2xs"
            >
              <button
                type="button"
                role="tab"
                id="tab-brands"
                aria-selected={activeTab === "brands"}
                aria-controls="panel-workflow"
                onClick={() => setActiveTab("brands")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                  activeTab === "brands"
                    ? "bg-btn-primary text-btn-primary-text shadow-xs"
                    : "text-slate-text hover:text-navy"
                )}
              >
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>For Brands</span>
              </button>

              <button
                type="button"
                role="tab"
                id="tab-creators"
                aria-selected={activeTab === "creators"}
                aria-controls="panel-workflow"
                onClick={() => setActiveTab("creators")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                  activeTab === "creators"
                    ? "bg-btn-primary text-btn-primary-text shadow-xs"
                    : "text-slate-text hover:text-navy"
                )}
              >
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                <span>For Creators</span>
              </button>
            </div>
          </div>
        </FadeIn>

        <div
          id="panel-workflow"
          role="tabpanel"
          aria-labelledby={activeTab === "brands" ? "tab-brands" : "tab-creators"}
          className="mt-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
            >
              {steps.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-border-warm bg-surface p-6 shadow-[var(--shadow-soft)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-2xl font-bold tabular-nums tracking-tight text-accent">
                      {item.step}
                    </span>
                    {idx < steps.length - 1 && (
                      <span
                        className="hidden h-px w-10 bg-border-strong lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold leading-snug tracking-tight text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-text">
                    {item.description}
                  </p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex justify-center">
            {activeTab === "brands" ? (
              <ButtonLink href="/brands" variant="primary" size="md">
                <span>Start a Brand Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : (
              <ButtonLink href="/join" variant="accent" size="md">
                <span>Apply as a Creator</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
