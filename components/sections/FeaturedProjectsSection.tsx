"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import {
  TrendingUp,
  ShieldCheck,
  Clock,
  ArrowRight,
  Quote,
  Building2,
  ShoppingCart,
  HeartPulse
} from "lucide-react";

export function FeaturedProjectsSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-[#EAEAEA]" id="case-studies">
      <Container>
        {/* Section Header */}
        <SectionHeading
          eyebrow="FEATURED PROJECTS & SUCCESS STORIES"
          title="Technology That Creates"
          highlightedText="Real Business Impact"
          description="We partner with businesses across industries to solve complex challenges, modernize operations and unlock measurable growth through technology."
        />

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
          {/* Left Column: Large Case Study + Testimonial (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Main Featured Case Study Card */}
            <div className="bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-8 shadow-card hover:shadow-card-hover transition-all">
              <div className="flex flex-col sm:flex-row gap-6 items-start mb-6">
                {/* 3D Visual Box */}
                <div className="w-full sm:w-48 h-48 rounded-2xl bg-gradient-to-br from-[#EFFFF2] to-[#D1EBD6] border border-[#118A37]/20 flex items-center justify-center shrink-0">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-12 rounded-xl bg-[#118A37] flex items-center justify-center text-white text-2xl shadow-lg mb-2">
                      ☁️
                    </div>
                    <div className="w-20 h-4 rounded-full bg-[#118A37]/20" />
                  </div>
                </div>

                {/* Case Study Summary */}
                <div className="flex-grow">
                  <span className="inline-block px-2.5 py-0.5 rounded-[6px] bg-[#EFFFF2] text-[#118A37] text-xs font-bold uppercase tracking-wider mb-2 border border-[#118A37]/20">
                    ENTERPRISE SOLUTION
                  </span>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#111111] mb-4">
                    Integrated Cloud Platform for Operational Excellence
                  </h3>

                  <div className="mb-4">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                      CHALLENGE
                    </span>
                    <p className="text-xs text-[#5F6368] leading-relaxed">
                      The client faced siloed systems, manual processes and limited visibility across operations, impacting efficiency and decision-making.
                    </p>
                  </div>
                </div>
              </div>

              {/* Outcomes with Icons */}
              <div className="pt-6 border-t border-gray-200/60 mb-6">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-3">
                  OUTCOME
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-[#5F6368]">
                      Streamlined operations & visibility
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-[#5F6368]">
                      Enhanced data security & compliance
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-[#5F6368]">
                      High performance & cloud scale
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Link
                  href="/solutions/digital-transformation-solution"
                  className="inline-flex items-center text-sm font-bold text-[#118A37] hover:text-[#0D6B2B]"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* Testimonial Quote Card */}
            <div className="bg-[#F9FAFB] rounded-[24px] border border-[#EAEAEA] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-12 h-12 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                <Quote className="w-6 h-6" />
              </div>

              <div className="flex-grow">
                <p className="text-sm text-[#111111] font-medium italic leading-relaxed mb-4">
                  &ldquo;Florix Technologies understood our challenges and delivered a solution that transformed the way we operate. Their expertise, commitment and support made a tangible difference in our business.&rdquo;
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-[#111111] block">
                      Enterprise Client Leadership
                    </span>
                    <span className="text-[11px] text-[#5F6368]">
                      Operations Director | Healthcare & Corporate
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#118A37]" />
                    <span className="w-2 h-2 rounded-full bg-gray-300" />
                    <span className="w-2 h-2 rounded-full bg-gray-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 2 Secondary Project Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Card 1: Retail Omnichannel */}
            <div className="bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-6 sm:p-7 shadow-card hover:shadow-card-hover transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-[6px] bg-[#EFFFF2] text-[#118A37] text-xs font-bold uppercase tracking-wider border border-[#118A37]/20">
                  RETAIL & E-COMMERCE
                </span>
                <ShoppingCart className="w-5 h-5 text-[#118A37]" />
              </div>

              <h3 className="text-lg font-bold text-[#111111] mb-3">
                Omnichannel Commerce Platform Modernization
              </h3>

              <div className="mb-3">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  CHALLENGE
                </span>
                <p className="text-xs text-[#5F6368] leading-relaxed">
                  Disconnected channels and legacy systems leading to inconsistent customer experience.
                </p>
              </div>

              <div className="mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  OUTCOME
                </span>
                <p className="text-xs text-[#5F6368] leading-relaxed">
                  Unified customer experience and increased operational agility across all channels.
                </p>
              </div>

              <div className="flex justify-end pt-3 border-t border-gray-100">
                <Link
                  href="/solutions/business-growth-solution"
                  className="inline-flex items-center text-xs font-bold text-[#118A37] hover:text-[#0D6B2B]"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>

            {/* Card 2: Healthcare Security */}
            <div className="bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-6 sm:p-7 shadow-card hover:shadow-card-hover transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-[6px] bg-[#EFFFF2] text-[#118A37] text-xs font-bold uppercase tracking-wider border border-[#118A37]/20">
                  HEALTHCARE
                </span>
                <HeartPulse className="w-5 h-5 text-[#118A37]" />
              </div>

              <h3 className="text-lg font-bold text-[#111111] mb-3">
                Secure Healthcare Data Management Solution
              </h3>

              <div className="mb-3">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  CHALLENGE
                </span>
                <p className="text-xs text-[#5F6368] leading-relaxed">
                  Managing sensitive patient data securely while ensuring accessibility and compliance.
                </p>
              </div>

              <div className="mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  OUTCOME
                </span>
                <p className="text-xs text-[#5F6368] leading-relaxed">
                  Improved data security, regulatory compliance and operational efficiency.
                </p>
              </div>

              <div className="flex justify-end pt-3 border-t border-gray-100">
                <Link
                  href="/solutions/healthcare-technology-solution"
                  className="inline-flex items-center text-xs font-bold text-[#118A37] hover:text-[#0D6B2B]"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
