import { Hero } from "@/components/sections/hero";
import { SocialProof } from "@/components/sections/social-proof";
import { PainPoints } from "@/components/sections/pain-points";
import { Solutions } from "@/components/sections/solutions";
import { Benefits } from "@/components/sections/benefits";
import { HowItWorks } from "@/components/sections/how-it-works";
import { WhyEkam } from "@/components/sections/why-ekam";
import { Industries } from "@/components/sections/industries";
import { AutomationExamples } from "@/components/sections/automation-examples";
import { BeforeAfter } from "@/components/sections/before-after";
import { RoiCalculator } from "@/components/sections/roi-calculator";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      {/* 1 */} <Hero />
      {/* 2 */} <SocialProof />
      {/* 3 */} <PainPoints />
      {/* 4 */} <Solutions />
      {/* 5 */} <Benefits />
      {/* 6 */} <HowItWorks />
      {/* 7 */} <WhyEkam />
      {/* 8 */} <Industries />
      {/* 9 */} <AutomationExamples />
      {/* 10 */} <BeforeAfter />
      {/* 11 */} <RoiCalculator />
      {/* 12 */} <Testimonials />
      {/* 13 */} <Faq />
      {/* 14 */} <FinalCta />
      {/* 15 (Footer is in layout) + booking form */} <Contact />
    </>
  );
}
