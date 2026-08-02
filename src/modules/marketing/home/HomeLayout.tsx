import { HeroSection } from "./sections/HeroSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { FinalCtaSection } from "./sections/FinalCtaSection";

export function HomeLayout() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <FinalCtaSection />
    </>
  );
}
