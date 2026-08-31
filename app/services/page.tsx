import React from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { SERVICES, DIVISIONS } from "@/data/servicesData";
import { DivisionGraphic } from "@/graphics/IsometricGraphics";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise Services Catalogue",
  description: "Explore Florix Technologies' full suite of Managed IT, Cloud, Custom Software, Workplace Hardware, and Professional IT Programs."
};

export default function ServicesPage() {
  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="ENTERPRISE SERVICE CATALOGUE"
          title="End-to-End Technology Services"
          highlightedText="Under One Roof"
          description="We deliver comprehensive capabilities across infrastructure, cloud, custom software development, workplace hardware, and workforce enablement."
        />

        {/* Divisions & Services Directory */}
        <div className="space-y-16">
          {DIVISIONS.map((division) => {
            const divisionServices = SERVICES.filter((s) => s.divisionId === division.id);
            return (
              <div key={division.id} className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-10 shadow-card">
                {/* Division Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-gray-100 mb-8">
                  <div className="flex items-center gap-4">
                    <DivisionGraphic divisionId={division.id} className="w-14 h-14" />
                    <div>
                      <div className="inline-block px-2 py-0.5 rounded bg-[#EFFFF2] text-[#118A37] text-[11px] font-extrabold tracking-wider mb-1">
                        {division.id}
                      </div>
                      <h2 className="text-2xl font-bold text-[#111111]">{division.name}</h2>
                      <p className="text-xs sm:text-sm text-[#5F6368]">{division.tagline}</p>
                    </div>
                  </div>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {divisionServices.map((service) => (
                    <div
                      key={service.slug}
                      className="bg-[#FCFDFD] rounded-[20px] border border-[#EAEAEA] p-6 hover:shadow-card hover:-translate-y-1 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <h3 className="text-lg font-bold text-[#111111] mb-2 group-hover:text-[#118A37] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs text-[#5F6368] leading-relaxed mb-4">
                          {service.overview}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {service.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center text-xs font-bold text-[#118A37] hover:text-[#0D6B2B] pt-3 border-t border-gray-100"
                      >
                        <span>Explore Capabilities</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Consultation Banner */}
        <div className="mt-16 p-8 sm:p-10 rounded-[24px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Looking for a Tailored Technical Capability?
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-6">
            Speak with our senior architects to discuss custom integration, SLAs, and technical specifications.
          </p>
          <Button href="/consultation" variant="primary" size="md" showArrow>
            Get Free Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
