import React from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { DIVISIONS, SERVICES } from "@/data/servicesData";
import { DivisionGraphic } from "@/graphics/IsometricGraphics";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology Practices",
  description: "Florix Technologies core practice areas: Managed IT & Cloud, Digital & Software, Hardware & Infrastructure, and Professional IT Programs."
};

export default function TechnologyPracticesPage() {
  const practices = [
    {
      slug: "managed-it-cloud",
      name: "Managed IT & Cloud Practice",
      divisionId: "D01",
      description: "Enterprise IT operations, multi-cloud management, disaster recovery, Microsoft 365, and proactive SLA-backed support.",
      services: SERVICES.filter((s) => s.divisionId === "D01")
    },
    {
      slug: "digital-software",
      name: "Digital & Software Practice",
      divisionId: "D02",
      description: "Full-stack web application development, custom software engineering, AI assistants, automation, and business intelligence.",
      services: SERVICES.filter((s) => s.divisionId === "D02")
    },
    {
      slug: "hardware-infrastructure",
      name: "Hardware & Infrastructure Practice",
      divisionId: "D03",
      description: "Workplace IT setups, enterprise structured cabling, server racks, mesh Wi-Fi deployments, and device AMC maintenance.",
      services: SERVICES.filter((s) => s.divisionId === "D03")
    },
    {
      slug: "professional-it-programs",
      name: "Professional IT Programs Practice",
      divisionId: "D04",
      description: "Hands-on technology workshops, enterprise workforce upskilling, and emerging technology bootcamps.",
      services: SERVICES.filter((s) => s.divisionId === "D04")
    }
  ];

  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="TECHNOLOGY PRACTICES"
          title="Multidisciplinary Centers of"
          highlightedText="Engineering Excellence"
          description="Florix Technologies organizes deep domain specializations across four distinct practice groups to guarantee technological depth and seamless cross-functional delivery."
        />

        {/* Practices List */}
        <div className="space-y-12 mb-16">
          {practices.map((practice) => (
            <div
              key={practice.slug}
              className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-10 shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-gray-100 mb-6">
                <div className="flex items-center gap-4">
                  <DivisionGraphic divisionId={practice.divisionId} className="w-16 h-16" />
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded bg-[#EFFFF2] text-[#118A37] text-xs font-bold mb-1">
                      {practice.divisionId} Practice
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#111111]">{practice.name}</h2>
                  </div>
                </div>

                <Link
                  href={`/technology-practices/${practice.slug}`}
                  className="inline-flex items-center text-sm font-bold text-[#118A37] hover:text-[#0D6B2B]"
                >
                  <span>Practice Overview</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>

              <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed mb-6">
                {practice.description}
              </p>

              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                  Core Practice Capabilities:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {practice.services.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="p-3.5 rounded-xl bg-[#FCFDFD] border border-[#EAEAEA] hover:border-[#118A37]/30 hover:bg-[#EFFFF2]/50 transition-all flex items-center justify-between text-xs font-semibold text-[#111111] group"
                    >
                      <span>{srv.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#118A37] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Footer */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-4xl font-black mb-3">
            Combine Multiple Practices for Your Enterprise
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Our unified teams collaborate across cloud, software, hardware, and training to deliver seamless end-to-end technology solutions.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Consult with Our Practice Leads
          </Button>
        </div>
      </Container>
    </div>
  );
}
