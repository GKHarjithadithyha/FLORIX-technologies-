import React from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { INDUSTRIES } from "@/data/industriesData";
import {
  Building2,
  HeartPulse,
  GraduationCap,
  ShoppingCart,
  Factory,
  Hotel,
  Briefcase,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Industry-focused technology solutions for Corporate & SMEs, Healthcare, Education, Retail, Manufacturing, Hospitality, and Professional Services."
};

export default function IndustriesPage() {
  const getIndustryIcon = (slug: string) => {
    switch (slug) {
      case "corporate-smes": return <Building2 className="w-6 h-6" />;
      case "healthcare": return <HeartPulse className="w-6 h-6" />;
      case "education": return <GraduationCap className="w-6 h-6" />;
      case "retail-ecommerce": return <ShoppingCart className="w-6 h-6" />;
      case "manufacturing-industrial": return <Factory className="w-6 h-6" />;
      case "hospitality-tourism": return <Hotel className="w-6 h-6" />;
      case "professional-services": return <Briefcase className="w-6 h-6" />;
      default: return <Building2 className="w-6 h-6" />;
    }
  };

  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="INDUSTRIES WE EMPOWER"
          title="Sector-Specific Technology Solutions"
          highlightedText="For Sustainable Growth"
          description="Technology works best when built around your industry's specific workflows, operational realities, and regulatory requirements."
        />

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.slug}
              className="bg-white rounded-[24px] border border-[#EAEAEA] p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIndustryIcon(industry.slug)}
                </div>

                <h3 className="text-2xl font-bold text-[#111111] mb-2 group-hover:text-[#118A37] transition-colors">
                  {industry.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed mb-6">
                  {industry.tagline}
                </p>

                <div className="space-y-2 mb-6">
                  {industry.businessOutcomes.slice(0, 3).map((bo, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#111111]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#118A37] shrink-0" />
                      <span>{bo}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Vertical Solutions</span>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="inline-flex items-center text-sm font-bold text-[#118A37] hover:text-[#0D6B2B]"
                >
                  <span>Explore Sector</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation CTA */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-4xl font-black mb-3">
            Don&apos;t See Your Industry Listed?
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Our flexible architecture and multi-disciplinary teams adapt to bespoke enterprise sectors. Speak with us today.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Request Industry Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
