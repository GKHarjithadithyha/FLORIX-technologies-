import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/ui/Container";
import { Button } from "@/ui/Button";
import { SERVICES, DIVISIONS } from "@/data/servicesData";
import { DivisionGraphic } from "@/graphics/IsometricGraphics";
import { ArrowRight, CheckCircle2, ChevronRight, Layers, Sparkles } from "lucide-react";
import type { Metadata } from "next";

const PRACTICES_META: Record<string, { name: string; divisionId: string; tagline: string; overview: string }> = {
  "managed-it-cloud": {
    name: "Managed IT & Cloud Practice",
    divisionId: "D01",
    tagline: "Keeping Your Business Connected, Secure, and Future-Ready",
    overview: "Our Managed IT & Cloud practice delivers enterprise-grade infrastructure management, hybrid cloud migration, Microsoft 365 enablement, and proactive 24/7 security monitoring."
  },
  "digital-software": {
    name: "Digital & Software Practice",
    divisionId: "D02",
    tagline: "Building Digital Experiences That Drive Business Growth",
    overview: "Our Digital & Software engineering practice builds modern full-stack web applications, custom CRM platforms, conversational AI assistants, and enterprise workflow automation engines."
  },
  "hardware-infrastructure": {
    name: "Hardware & Infrastructure Practice",
    divisionId: "D03",
    tagline: "Reliable Technology Infrastructure for Modern Workplaces",
    overview: "Our Hardware & Infrastructure practice provides turnkey office IT setups, structured Cat6/fiber cabling, high-density Wi-Fi networks, workstation procurement, and hardware AMC."
  },
  "professional-it-programs": {
    name: "Professional IT Programs Practice",
    divisionId: "D04",
    tagline: "Developing Future-Ready Technology Professionals",
    overview: "Our Professional IT Programs practice bridges the academic-industry divide through project-based technology training, corporate upskilling, and AI workshops."
  }
};

export async function generateStaticParams() {
  return Object.keys(PRACTICES_META).map((p) => ({ practice: p }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ practice: string }>;
}): Promise<Metadata> {
  const { practice: slug } = await params;
  const meta = PRACTICES_META[slug];
  if (!meta) return { title: "Practice Not Found" };
  return {
    title: `${meta.name} — Technology Practice`,
    description: meta.overview
  };
}

export default async function PracticeDetailPage({
  params,
}: {
  params: Promise<{ practice: string }>;
}) {
  const { practice: slug } = await params;
  const meta = PRACTICES_META[slug];

  if (!meta) {
    notFound();
  }

  const practiceServices = SERVICES.filter((s) => s.practiceSlug === slug || s.divisionId === meta.divisionId);

  return (
    <div className="py-10 sm:py-16">
      <Container>
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-8 overflow-x-auto">
          <Link href="/" className="hover:text-[#118A37]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/technology-practices" className="hover:text-[#118A37]">Technology Practices</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#118A37] font-semibold truncate">{meta.name}</span>
        </div>

        {/* Hero Card */}
        <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-12 shadow-card mb-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EFFFF2] text-[#118A37] text-xs font-bold mb-4 border border-[#118A37]/20">
                {meta.divisionId} PRACTICE AREA
              </span>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tight leading-[1.15] mb-4">
                {meta.name}
              </h1>

              <p className="text-lg text-[#118A37] font-semibold mb-6">
                {meta.tagline}
              </p>

              <p className="text-base text-[#5F6368] leading-relaxed mb-8">
                {meta.overview}
              </p>

              <div className="flex flex-wrap gap-4">
                <Button href="/consultation" variant="primary" size="md" showArrow>
                  Consult Practice Lead
                </Button>
                <Button href="/services" variant="outline" size="md">
                  View All Services
                </Button>
              </div>
            </div>

            <div className="shrink-0 p-6 rounded-3xl bg-[#F9FAFB] border border-[#EAEAEA]">
              <DivisionGraphic divisionId={meta.divisionId} className="w-28 h-28" />
            </div>
          </div>
        </div>

        {/* Practice Services Grid */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-8">
            Services & Capabilities in this Practice
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceServices.map((service) => (
              <div
                key={service.slug}
                className="bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-7 shadow-xs hover:shadow-card hover:-translate-y-1.5 transition-all flex flex-col justify-between group"
              >
                <div>
                  <h3 className="text-xl font-bold text-[#111111] mb-2 group-hover:text-[#118A37] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed mb-6">
                    {service.overview}
                  </p>
                  <div className="space-y-2 mb-6">
                    {service.features.slice(0, 2).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#111111]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#118A37] shrink-0" />
                        <span>{feat.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-end">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center text-xs font-bold text-[#118A37] hover:text-[#0D6B2B]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-4xl font-black mb-3">
            Engage Our {meta.name}
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Let us help you plan, architect, deploy and maintain future-ready technology for your enterprise.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Schedule Free Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
