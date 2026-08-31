import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/ui/Container";
import { Button } from "@/ui/Button";
import { SOLUTIONS, SolutionItem } from "@/data/solutionsData";
import {
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  HelpCircle,
  PlusCircle,
  Package,
  Layers,
  ChevronRight
} from "lucide-react";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ solution: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ solution: string }>;
}): Promise<Metadata> {
  const { solution: slug } = await params;
  const solution = SOLUTIONS.find((s) => s.slug === slug);
  if (!solution) return { title: "Solution Not Found" };
  return {
    title: `${solution.title} — Business Solution Package`,
    description: solution.overview
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ solution: string }>;
}) {
  const { solution: slug } = await params;
  const solution = SOLUTIONS.find((s) => s.slug === slug);

  if (!solution) {
    notFound();
  }

  return (
    <div className="py-10 sm:py-16">
      <Container>
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-8 overflow-x-auto">
          <Link href="/" className="hover:text-[#118A37]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/solutions" className="hover:text-[#118A37]">Solutions</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#118A37] font-semibold truncate">{solution.title}</span>
        </div>

        {/* Hero Card */}
        <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-12 shadow-card mb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              {solution.divisionCodes.map((code) => (
                <span key={code} className="px-2.5 py-0.5 rounded bg-[#EFFFF2] text-[#118A37] text-xs font-bold">
                  {code}
                </span>
              ))}
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                {solution.type === "division" ? "Core Business Package" : "Industry Specialized Solution"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tight leading-[1.15] mb-4">
              {solution.title}
            </h1>

            <p className="text-lg text-[#118A37] font-semibold mb-6">
              Ideal for: {solution.idealFor}
            </p>

            <p className="text-base text-[#5F6368] leading-relaxed mb-8">
              {solution.overview}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button href="/consultation" variant="primary" size="md" showArrow>
                Get Free Consultation
              </Button>
              <Button href="/contact" variant="outline" size="md">
                Talk to Solution Architect
              </Button>
            </div>
          </div>
        </div>

        {/* Challenge vs Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#111111]">The Business Challenge</h3>
            </div>
            <p className="text-sm text-[#5F6368] leading-relaxed">
              {solution.businessChallenge}
            </p>
          </div>

          <div className="bg-white rounded-[24px] border border-[#EAEAEA] p-8 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#111111]">The Florix Approach</h3>
            </div>
            <p className="text-sm text-[#5F6368] leading-relaxed">
              {solution.florixApproach}
            </p>
          </div>
        </div>

        {/* Package Inclusions Breakdown */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Package className="w-6 h-6 text-[#118A37]" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
              Included Divisions & Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solution.includedDivisions.map((div) => (
              <div key={div.id} className="bg-white rounded-[24px] border border-[#EAEAEA] p-7 shadow-xs">
                <div className="inline-block px-2.5 py-0.5 rounded bg-[#EFFFF2] text-[#118A37] text-xs font-bold mb-3">
                  {div.id}
                </div>
                <h3 className="text-lg font-bold text-[#111111] mb-4">{div.name}</h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#5F6368]">
                  {div.services.map((srv, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#118A37] shrink-0" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Expected Outcomes */}
        <div className="bg-[#F9FAFB] rounded-[28px] border border-[#EAEAEA] p-8 sm:p-12 mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-8">
            Expected Business Outcomes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solution.expectedOutcomes.map((outcome, idx) => (
              <div key={idx} className="bg-white rounded-[20px] p-6 border border-[#EAEAEA]">
                <span className="w-8 h-8 rounded-full bg-[#EFFFF2] text-[#118A37] font-bold flex items-center justify-center mb-4 text-xs">
                  {idx + 1}
                </span>
                <h3 className="text-base font-bold text-[#111111] mb-2">{outcome.title}</h3>
                <p className="text-xs text-[#5F6368] leading-relaxed">{outcome.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Optional Add-Ons */}
        {solution.optionalAddons.length > 0 && (
          <div className="mb-16">
            <h3 className="text-xl font-bold text-[#111111] mb-4">Optional Add-ons & Custom Enhancements</h3>
            <div className="flex flex-wrap gap-3">
              {solution.optionalAddons.map((addon, idx) => (
                <div key={idx} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EAEAEA] text-xs font-semibold text-[#111111] shadow-xs">
                  <PlusCircle className="w-4 h-4 text-[#118A37]" />
                  <span>{addon}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQs */}
        {solution.faqs.length > 0 && (
          <div className="bg-[#FCFDFD] rounded-[28px] border border-[#EAEAEA] p-8 mb-16">
            <h3 className="text-2xl font-bold text-[#111111] mb-6">Package FAQs</h3>
            <div className="space-y-4">
              {solution.faqs.map((faq, idx) => (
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
            Ready to Deploy the {solution.title}?
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Get a comprehensive implementation roadmap, fixed pricing structure, and deployment schedule.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Request Package Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
