import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/ui/Container";
import { Button } from "@/ui/Button";
import { INDUSTRIES, IndustryItem } from "@/data/industriesData";
import {
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  HelpCircle,
  Briefcase,
  Layers,
  ChevronRight,
  Target
} from "lucide-react";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({ industry: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string }>;
}): Promise<Metadata> {
  const { industry: slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) return { title: "Industry Not Found" };
  return {
    title: `${industry.name} Technology Solutions`,
    description: industry.overview
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry: slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);

  if (!industry) {
    notFound();
  }

  return (
    <div className="py-10 sm:py-16">
      <Container>
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-8 overflow-x-auto">
          <Link href="/" className="hover:text-[#118A37]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/industries" className="hover:text-[#118A37]">Industries</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#118A37] font-semibold truncate">{industry.name}</span>
        </div>

        {/* Hero Card */}
        <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-12 shadow-card mb-12">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-[#EFFFF2] text-[#118A37] text-xs font-bold mb-4 border border-[#118A37]/20">
              INDUSTRY SOLUTIONS
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tight leading-[1.15] mb-4">
              {industry.name} Technology Solutions
            </h1>

            <p className="text-lg text-[#118A37] font-semibold mb-6">
              {industry.headline}
            </p>

            <p className="text-base text-[#5F6368] leading-relaxed mb-8">
              {industry.overview}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button href="/consultation" variant="primary" size="md" showArrow>
                Get Free Consultation
              </Button>
              <Button href="/contact" variant="outline" size="md">
                Talk to Industry Expert
              </Button>
            </div>
          </div>
        </div>

        {/* Industry Challenges & Florix Support */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-6 bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#111111]">Sector Challenges</h3>
            </div>
            <div className="space-y-4">
              {industry.challenges.map((c, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-gray-100">
                  <h4 className="text-sm font-bold text-[#111111] mb-1">{c.title}</h4>
                  <p className="text-xs text-[#5F6368] leading-relaxed">{c.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-[24px] border border-[#EAEAEA] p-8 shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#111111]">How Florix Helps</h3>
              </div>
              <div className="space-y-3 mb-6">
                {industry.howFlorixHelps.map((h, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#111111]">
                    <CheckCircle2 className="w-4 h-4 text-[#118A37] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Recommended Solutions:
              </h4>
              <div className="flex flex-wrap gap-2">
                {industry.relevantSolutions.map((sol) => (
                  <Link
                    key={sol}
                    href={`/solutions/${sol}`}
                    className="text-xs px-3 py-1.5 rounded-full bg-[#EFFFF2] text-[#118A37] font-semibold hover:bg-[#118A37] hover:text-white transition-colors"
                  >
                    {sol.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Business Outcomes & Real-World Use Cases */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Business Outcomes */}
          <div className="bg-[#F9FAFB] rounded-[24px] border border-[#EAEAEA] p-8">
            <h3 className="text-xl font-bold text-[#111111] mb-6">
              Measurable Business Outcomes
            </h3>
            <div className="space-y-3">
              {industry.businessOutcomes.map((bo, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-100 text-xs sm:text-sm font-medium text-[#111111]">
                  <Target className="w-4 h-4 text-[#118A37] shrink-0" />
                  <span>{bo}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div className="bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-8">
            <h3 className="text-xl font-bold text-[#111111] mb-6">
              Proven Industry Use Cases
            </h3>
            <div className="space-y-3">
              {industry.useCases.map((uc, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-100 text-xs sm:text-sm text-[#5F6368]">
                  <Briefcase className="w-4 h-4 text-[#118A37] shrink-0" />
                  <span>{uc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Industry FAQs */}
        {industry.faqs.length > 0 && (
          <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-10 mb-16 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <HelpCircle className="w-6 h-6 text-[#118A37]" />
              <h3 className="text-2xl font-bold text-[#111111]">Industry FAQs</h3>
            </div>
            <div className="space-y-4">
              {industry.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#FCFDFD] border border-[#EAEAEA]">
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
            Transform Your {industry.name} Operations
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Let our industry specialists design a secure, compliant and high-efficiency technology roadmap for your organization.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Schedule Free Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
