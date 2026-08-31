import React from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { SOLUTIONS } from "@/data/solutionsData";
import { ArrowRight, Layers, Target, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Solution Packages",
  description: "Explore Florix Technologies' packaged business outcomes: Startup Launch, Smart Office, Business Growth, Digital Transformation, Healthcare, and Education."
};

export default function SolutionsPage() {
  const divisionSolutions = SOLUTIONS.filter((s) => s.type === "division");
  const industrySolutions = SOLUTIONS.filter((s) => s.type === "industry");

  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="BUSINESS SOLUTION PACKAGES"
          title="Complete Technology Packages"
          highlightedText="Built for Business Outcomes"
          description="We combine our expertise across Managed IT, Cloud, Custom Software, AI, and Hardware Infrastructure into structured, outcome-focused packages."
        />

        {/* Division Solution Packages */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#111111]">Core Business Solutions</h2>
              <p className="text-xs sm:text-sm text-[#5F6368]">Cross-division packages for organizations at every growth stage</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {divisionSolutions.map((solution) => (
              <div
                key={solution.slug}
                className="bg-white rounded-[24px] border border-[#EAEAEA] p-8 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    {solution.divisionCodes.map((c) => (
                      <span key={c} className="px-2.5 py-0.5 rounded bg-[#EFFFF2] text-[#118A37] text-xs font-bold">
                        {c}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl font-bold text-[#111111] mb-2 group-hover:text-[#118A37] transition-colors">
                    {solution.title}
                  </h3>

                  <p className="text-xs font-semibold text-[#118A37] mb-3">
                    Ideal for: {solution.idealFor}
                  </p>

                  <p className="text-sm text-[#5F6368] leading-relaxed mb-6">
                    {solution.tagline}
                  </p>

                  <div className="space-y-2 mb-6">
                    {solution.expectedOutcomes.slice(0, 2).map((o, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#111111] font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#118A37] shrink-0 mt-0.5" />
                        <span>{o.title}: {o.description}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-medium">Full turnkey package</span>
                  <Link
                    href={`/solutions/${solution.slug}`}
                    className="inline-flex items-center text-sm font-bold text-[#118A37] hover:text-[#0D6B2B]"
                  >
                    <span>View Package Details</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Industry Solution Packages */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#111111]">Industry Specialized Solutions</h2>
              <p className="text-xs sm:text-sm text-[#5F6368]">Specialized packages engineered for vertical sector compliance and workflows</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industrySolutions.map((solution) => (
              <div
                key={solution.slug}
                className="bg-white rounded-[24px] border border-[#EAEAEA] p-8 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    {solution.divisionCodes.map((c) => (
                      <span key={c} className="px-2.5 py-0.5 rounded bg-[#EFFFF2] text-[#118A37] text-xs font-bold">
                        {c}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl font-bold text-[#111111] mb-2 group-hover:text-[#118A37] transition-colors">
                    {solution.title}
                  </h3>

                  <p className="text-xs font-semibold text-[#118A37] mb-3">
                    Ideal for: {solution.idealFor}
                  </p>

                  <p className="text-sm text-[#5F6368] leading-relaxed mb-6">
                    {solution.tagline}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-medium">Compliance-ready</span>
                  <Link
                    href={`/solutions/${solution.slug}`}
                    className="inline-flex items-center text-sm font-bold text-[#118A37] hover:text-[#0D6B2B]"
                  >
                    <span>View Package Details</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-4xl font-black mb-3">
            Need a Custom Solution Package?
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Tell us about your organization and our specialists will assemble the ideal service bundle for your operational model.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Build Your Package
          </Button>
        </div>
      </Container>
    </div>
  );
}
