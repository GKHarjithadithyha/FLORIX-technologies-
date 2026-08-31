import React from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { DIVISIONS, SERVICES } from "@/data/servicesData";
import { DivisionGraphic } from "@/graphics/IsometricGraphics";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Expertise — Multidisciplinary Technology Capabilities",
  description: "Explore Florix Technologies' multidisciplinary capabilities across Managed IT, Cloud Solutions, Digital & Software, Hardware Infrastructure, and Professional IT Programs."
};

export default function ExpertisePage() {
  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="OUR EXPERTISE"
          title="Multidisciplinary Technology"
          highlightedText="Under One Unified Team"
          description="We combine deep technical capabilities across four major practice areas to design, implement, and maintain future-ready technology ecosystems."
        />

        {/* 4 Divisions Full Breakdown */}
        <div className="space-y-12 mb-16">
          {DIVISIONS.map((division) => {
            const divisionServices = SERVICES.filter((s) => s.divisionId === division.id);
            return (
              <div
                key={division.id}
                className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-12 shadow-card"
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-gray-100 mb-8">
                  <div className="flex items-start gap-5">
                    <DivisionGraphic divisionId={division.id} className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded bg-[#EFFFF2] text-[#118A37] text-xs font-bold mb-2">
                        {division.id} PRACTICE
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-2">{division.name}</h2>
                      <p className="text-sm text-[#118A37] font-semibold">{division.tagline}</p>
                    </div>
                  </div>

                  <Button href={`/services?division=${division.id}`} variant="outline" size="md" showArrow className="shrink-0">
                    Explore All {division.id} Services
                  </Button>
                </div>

                <p className="text-base text-[#5F6368] leading-relaxed mb-8">
                  {division.description}
                </p>

                {/* Services in this Division */}
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                  Key Capabilities in {division.name}:
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {divisionServices.map((service) => (
                    <div
                      key={service.slug}
                      className="bg-[#FCFDFD] rounded-[20px] border border-[#EAEAEA] p-6 flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="text-base font-bold text-[#111111] mb-2">{service.title}</h3>
                        <p className="text-xs text-[#5F6368] leading-relaxed mb-4">{service.tagline}</p>
                        <div className="space-y-1.5 mb-4">
                          {service.features.slice(0, 2).map((feat, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                              <CheckCircle2 className="w-3 h-3 text-[#118A37] shrink-0" />
                              <span>{feat.title}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center text-xs font-bold text-[#118A37] hover:text-[#0D6B2B] pt-3 border-t border-gray-100"
                      >
                        <span>View Service Details</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Footer */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-4xl font-black mb-3">
            Harness Our Full Multi-Disciplinary Team
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Tell us about your technical goals and we will assemble the exact blend of infrastructure, cloud, software and hardware expertise required.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Schedule Free Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
