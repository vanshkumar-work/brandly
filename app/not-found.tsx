import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { BrandLogo } from "@/components/layout/BrandLogo";

export default function NotFound() {
  return (
    <section className="bg-bg py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-xl rounded-3xl border border-border-warm bg-surface p-8 text-center shadow-[var(--shadow-card)] dark:border-[#22304A] dark:bg-[#131C2E] dark:shadow-none sm:p-12">
          <div className="flex justify-center">
            <BrandLogo size="lg" />
          </div>

          <p className="mt-6 text-xs font-medium uppercase tracking-[0.08em] text-accent">
            404 • Page Not Found
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold leading-[1.18] tracking-tight text-navy sm:text-4xl">
            This page seems to be off-brief
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-text sm:text-base">
            The link you followed may have moved or no longer exists. Jump back
            to our homepage or explore creator and brand partnerships below.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </ButtonLink>
            <ButtonLink href="/join" variant="secondary" size="md">
              <span>Join as Creator</span>
            </ButtonLink>
            <ButtonLink href="/brands" variant="ghost" size="md">
              <span>For Brands</span>
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
