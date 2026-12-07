"use client";

import { RotateCcw } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { BrandLogo } from "@/components/layout/BrandLogo";

export default function RouteError({
  reset,
  retry,
}: {
  error: unknown;
  reset?: () => void;
  retry?: () => void;
}) {
  const handleRetry = retry ?? reset;

  return (
    <section className="bg-bg py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-xl rounded-3xl border border-border-warm bg-surface p-8 text-center shadow-[var(--shadow-card)] dark:border-[#22304A] dark:bg-[#131C2E] dark:shadow-none sm:p-12">
          <div className="flex justify-center">
            <BrandLogo size="lg" />
          </div>

          <p className="mt-6 text-xs font-medium uppercase tracking-[0.08em] text-accent">
            Temporary Issue
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold leading-[1.18] tracking-tight text-navy sm:text-4xl">
            Something went wrong
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-text sm:text-base">
            We couldn&apos;t load this page right now. Please try refreshing or
            return to the Brandly homepage.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {handleRetry && (
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => handleRetry()}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Try again</span>
              </Button>
            )}
            <ButtonLink href="/" variant="secondary" size="md">
              <span>Return Home</span>
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
