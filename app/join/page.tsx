import { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CreatorRegistrationForm } from "@/components/forms/CreatorRegistrationForm";

export const metadata: Metadata = {
  title: "Join as Creator",
  description:
    "Apply to join Brandly's vetted creator roster for paid sponsorships, UGC assignments, and curated barter collaborations.",
};

async function CreatorFormLoader({
  searchParams,
}: {
  searchParams: Promise<{ niche?: string }>;
}) {
  const resolved = await searchParams;
  return <CreatorRegistrationForm initialNiche={resolved.niche} />;
}

export default function JoinPage({
  searchParams,
}: {
  searchParams: Promise<{ niche?: string }>;
}) {
  return (
    <section className="bg-bg py-14 md:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-accent dark:border-[#22304A] dark:bg-[#131C2E]">
            Creator Onboarding
          </p>
          <h1 className="mt-4 font-heading text-3xl font-bold leading-[1.24] tracking-normal text-navy md:text-4xl md:leading-[1.16] md:tracking-tight lg:text-[2.55rem]">
            Join the Brandly Creator Roster
          </h1>
          <p className="mt-4 text-base leading-[1.7] text-slate-text md:mt-3 md:leading-relaxed">
            One quick 4-step profile unlocks curated paid campaigns, UGC
            briefs, and structured barter product drops. Always free for
            creators.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-text sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
              Paid &amp; Barter Collabs
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Wallet className="h-4 w-4 text-accent" aria-hidden="true" />
              Clear Payout Schedules
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              Zero Onboarding Fee
            </span>
          </div>
        </div>

        <div className="mt-10">
          <Suspense
            fallback={
              <div className="mx-auto h-96 max-w-3xl animate-pulse rounded-2xl border border-border-warm bg-surface p-8 dark:border-[#22304A] dark:bg-[#131C2E]" />
            }
          >
            <CreatorFormLoader searchParams={searchParams} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
