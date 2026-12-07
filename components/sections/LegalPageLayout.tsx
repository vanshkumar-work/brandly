import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";

interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalPageLayout({
  eyebrow,
  title,
  lastUpdated,
  intro,
  sections,
}: LegalPageLayoutProps) {
  return (
    <section className="bg-bg py-14 md:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <p className="inline-flex items-center rounded-full border border-border-warm bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-accent dark:border-[#22304A] dark:bg-[#131C2E]">
              {eyebrow}
            </p>
            <h1 className="mt-4 font-heading text-3xl font-bold leading-[1.24] tracking-normal text-navy md:text-4xl md:leading-[1.16] md:tracking-tight">
              {title}
            </h1>
            <p className="mt-2 text-xs font-medium text-slate-muted">
              Last updated: {lastUpdated}
            </p>
          </div>

          <Card padding="lg" className="space-y-8">
            <p className="text-base leading-relaxed text-slate-text">
              {intro}
            </p>

            {sections.map((section) => (
              <div key={section.heading} className="space-y-2.5 border-t border-border-warm pt-6 dark:border-[#22304A]">
                <h2 className="font-heading text-xl font-bold leading-snug tracking-normal text-navy md:tracking-tight">
                  {section.heading}
                </h2>
                {section.body.map((para) => (
                  <p
                    key={para.slice(0, 24)}
                    className="text-base leading-relaxed text-slate-text"
                  >
                    {para}
                  </p>
                ))}
              </div>
            ))}

            <div className="border-t border-border-warm pt-6 text-sm text-slate-text dark:border-[#22304A]">
              Questions? Reach us at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-navy underline underline-offset-2 hover:text-accent"
              >
                {siteConfig.email}
              </a>{" "}
              or visit our{" "}
              <Link
                href="/contact"
                className="font-medium text-navy underline underline-offset-2 hover:text-accent"
              >
                Contact page
              </Link>
              .
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
