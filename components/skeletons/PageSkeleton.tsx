import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function PageSkeleton({ cards = 3 }: { cards?: number }) {
  return (
    <div className="bg-bg py-14 sm:py-20" aria-busy="true" aria-label="Loading page content">
      <Container>
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <div className="flex justify-center">
            <BrandLogo size="sm" linked={false} />
          </div>
          <div className="mx-auto h-6 w-36 animate-pulse rounded-full bg-surface-muted" />
          <div className="mx-auto h-10 w-3/4 animate-pulse rounded-xl bg-surface-muted" />
          <div className="mx-auto h-5 w-5/6 animate-pulse rounded-lg bg-surface-muted" />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: cards }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-border-warm bg-surface p-6 shadow-[var(--shadow-soft)]"
            >
              <div className="h-10 w-10 animate-pulse rounded-xl bg-surface-muted" />
              <div className="mt-4 h-6 w-2/3 animate-pulse rounded-lg bg-surface-muted" />
              <div className="mt-3 space-y-2">
                <div className="h-4 w-full animate-pulse rounded bg-surface-muted" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-surface-muted" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export function FormPageSkeleton() {
  return (
    <div className="bg-bg py-14 sm:py-20" aria-busy="true" aria-label="Loading form">
      <Container>
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="space-y-3 text-center">
            <div className="flex justify-center">
              <BrandLogo size="sm" linked={false} />
            </div>
            <div className="mx-auto h-6 w-32 animate-pulse rounded-full bg-surface-muted" />
            <div className="mx-auto h-10 w-2/3 animate-pulse rounded-xl bg-surface-muted" />
            <div className="mx-auto h-4 w-3/4 animate-pulse rounded-lg bg-surface-muted" />
          </div>

          <div className="rounded-2xl border border-border-warm bg-surface p-8 shadow-[var(--shadow-soft)]">
            <div className="grid gap-5 sm:grid-cols-2">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="h-4 w-24 animate-pulse rounded bg-surface-muted" />
                  <div className="h-11 w-full animate-pulse rounded-xl bg-surface-muted" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
