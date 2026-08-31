import { HeroSection } from "@/components/sections/HeroSection";
import { TrustRecognitionSection } from "@/components/sections/TrustRecognitionSection";
import { OurServicesSection } from "@/components/sections/OurServicesSection";
import { BusinessPackagesSection } from "@/components/sections/BusinessPackagesSection";
import { IndustriesWeServeSection } from "@/components/sections/IndustriesWeServeSection";
import { WhyChooseFlorixSection } from "@/components/sections/WhyChooseFlorixSection";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { LatestInsightsSection } from "@/components/sections/LatestInsightsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCallToActionSection } from "@/components/sections/FinalCallToActionSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trust & Recognition */}
      <TrustRecognitionSection />

      {/* 3. Our Services */}
      <OurServicesSection />

      {/* 4. Business Solution Packages */}
      <BusinessPackagesSection />

      {/* 5. Industries We Serve */}
      <IndustriesWeServeSection />

      {/* 6. Why Choose Florix */}
      <WhyChooseFlorixSection />

      {/* 7. How We Work */}
      <HowWeWorkSection />

      {/* 8. Featured Projects & Success Stories */}
      <FeaturedProjectsSection />

      {/* 9. Latest Insights */}
      <LatestInsightsSection />

      {/* 10. Frequently Asked Questions */}
      <FAQSection />

      {/* 11. Final Call-to-Action */}
      <FinalCallToActionSection />
    </>
  );
}
