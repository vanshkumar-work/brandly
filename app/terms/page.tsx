import type { Metadata } from "next";
import { termsOfServiceData } from "@/data/legal";
import { LegalPageLayout } from "@/components/sections/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing creator onboarding, paid and barter collaborations, and use of the Brandly website.",
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Terms of Service"
      lastUpdated={termsOfServiceData.lastUpdated}
      intro={termsOfServiceData.intro}
      sections={termsOfServiceData.sections}
    />
  );
}
