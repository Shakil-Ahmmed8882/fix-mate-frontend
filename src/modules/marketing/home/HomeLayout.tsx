import { HeroSection } from "./sections/HeroSection";
import { ValuePropsSection } from "./sections/ValuePropsSection";
import { ServicesOverviewSection } from "./sections/ServicesOverviewSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { TrustSection } from "./sections/TrustSection";
import { FinalCtaSection } from "./sections/FinalCtaSection";

export function HomeLayout() {
  return (
    <>
      <HeroSection />
      <ValuePropsSection />
      <ServicesOverviewSection />
      <HowItWorksSection />
      <TrustSection />
      <FinalCtaSection />
    </>
  );
}
