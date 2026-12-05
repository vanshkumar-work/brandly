import type { Metadata } from "next";
import { privacyPolicyData } from "@/data/legal";
import { LegalPageLayout } from "@/components/sections/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Brandly handles creator registration, brand enquiry, and cookie preference data.",
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated={privacyPolicyData.lastUpdated}
      intro={privacyPolicyData.intro}
      sections={privacyPolicyData.sections}
    />
  );
}
