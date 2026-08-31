import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/ui/Container";
import { Button } from "@/ui/Button";
import { SERVICES, ServiceItem } from "@/data/servicesData";
import {
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  HelpCircle,
  Briefcase,
  Layers,
  ChevronRight
} from "lucide-react";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} — ${service.divisionName}`,
    description: service.overview
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="py-10 sm:py-16">
      <Container>
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-8 overflow-x-auto">
          <Link href="/" className="hover:text-[#118A37]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/services" className="hover:text-[#118A37]">Services</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#118A37] font-semibold truncate">{service.title}</span>
        </div>

        {/* Hero Banner */}
        <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-12 shadow-card mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFFFF2] text-[#118A37] text-xs font-bold mb-4 border border-[#118A37]/20">
              <span>{service.divisionId}</span>
              <span>•</span>
              <span>{service.divisionName}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tight leading-[1.15] mb-4">
              {service.title}
            </h1>

            <p className="text-lg text-[#118A37] font-semibold mb-6">
              {service.tagline}
            </p>

            <p className="text-base text-[#5F6368] leading-relaxed mb-8">
              {service.overview}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button href="/consultation" variant="primary" size="md" showArrow>
                Get Free Consultation
              </Button>
              <Button href="/contact" variant="outline" size="md">
                Talk to an Expert
              </Button>
            </div>
          </div>
        </div>

        {/* Key Features Grid */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-8">
            Core Capabilities & Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((feat, idx) => (
              <div
                key={idx}
                className="bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-7 shadow-xs hover:border-[#118A37]/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0 font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#111111] mb-2">{feat.title}</h3>
                    <p className="text-sm text-[#5F6368] leading-relaxed">{feat.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Challenges & The Florix Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Challenges Solved */}
          <div className="lg:col-span-6 bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#111111]">Common Challenges Solved</h3>
            </div>
            <div className="space-y-4">
              {service.challengesSolved.map((c, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-gray-100">
                  <h4 className="text-sm font-bold text-[#111111] mb-1">{c.title}</h4>
                  <p className="text-xs text-[#5F6368] leading-relaxed">{c.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Florix Approach & Benefits */}
          <div className="lg:col-span-6 bg-white rounded-[24px] border border-[#EAEAEA] p-8 shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#111111]">The Florix Solution</h3>
              </div>
              <p className="text-sm text-[#5F6368] leading-relaxed mb-6">
                {service.florixSolution}
              </p>

              <h4 className="text-sm font-bold text-[#111111] mb-3">Key Business Benefits:</h4>
              <div className="space-y-2.5 mb-6">
                {service.benefits.map((b, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#111111] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#118A37] shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Ideal For:</span>
              <div className="flex flex-wrap gap-2">
                {service.idealFor.map((item) => (
                  <span key={item} className="text-xs px-2.5 py-1 rounded-full bg-[#EFFFF2] text-[#118A37] font-semibold">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        {service.faqs.length > 0 && (
          <div className="bg-[#F9FAFB] rounded-[28px] border border-[#EAEAEA] p-8 sm:p-10 mb-16">
            <div className="flex items-center gap-3 mb-6">
              <HelpCircle className="w-6 h-6 text-[#118A37]" />
              <h3 className="text-2xl font-bold text-[#111111]">Service FAQs</h3>
            </div>
            <div className="space-y-4">
              {service.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white border border-[#EAEAEA]">
                  <h4 className="text-base font-bold text-[#111111] mb-2">{faq.question}</h4>
                  <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Footer */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-4xl font-black mb-3">
            Ready to Deploy {service.title}?
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Speak directly with our technical leads to architect a custom implementation plan.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Schedule Free Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
