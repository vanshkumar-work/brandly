import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { StatsBand } from "@/components/sections/StatsBand";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <StatsBand />
      <AboutPreview />
      <ServicesSection />
      <HowItWorksSection />
      <WhyChooseSection />
      <CategoriesSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
