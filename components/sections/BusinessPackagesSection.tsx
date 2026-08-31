"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { SOLUTIONS } from "@/data/solutionsData";
import { ArrowRight, ShieldCheck, Target } from "lucide-react";

export function BusinessPackagesSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-[#EAEAEA]" id="solutions">
      <Container>
        {/* Section Header */}
        <SectionHeading
          eyebrow="BUSINESS SOLUTION PACKAGES"
          title="Solutions Built Around"
          highlightedText="Your Business"
          description="We combine the right mix of technology, tools and expertise to deliver practical solutions that solve real business challenges and drive measurable results."
        />

        {/* 3x2 Grid of Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {SOLUTIONS.map((solution) => (
            <div
              key={solution.slug}
              className="bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-7 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                {/* Division Tags */}
                <div className="flex items-center gap-1.5 mb-4">
                  {solution.divisionCodes.map((code) => (
                    <span
                      key={code}
                      className="px-2 py-0.5 rounded-[6px] bg-[#EFFFF2] text-[#118A37] text-[11px] font-extrabold tracking-wider"
                    >
                      {code}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#111111] mb-2 group-hover:text-[#118A37] transition-colors">
                  {solution.title}
                </h3>

                {/* Ideal For */}
                <div className="mb-4">
                  <span className="text-xs font-semibold text-[#118A37] block mb-0.5">
                    Ideal for
                  </span>
                  <span className="text-xs font-medium text-[#111111]">
                    {solution.idealFor}
                  </span>
                </div>

                {/* Tagline / Summary */}
                <p className="text-sm text-[#5F6368] leading-relaxed mb-6">
                  {solution.tagline}
                </p>
              </div>

              {/* Bottom Action Icon */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-end">
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="w-10 h-10 rounded-full bg-[#EFFFF2] text-[#118A37] hover:bg-[#118A37] hover:text-white flex items-center justify-center transition-colors group-hover:scale-105"
                  aria-label={`View details for ${solution.title}`}
                >
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Highlights Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-[24px] bg-[#F9FAFB] border border-[#EAEAEA]">
          <div className="flex items-center gap-3 text-sm font-bold text-[#111111]">
            <div className="w-9 h-9 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span>Business-focused solutions</span>
          </div>

          <Button href="/solutions" variant="primary" size="md" showArrow>
            Explore All Solutions
          </Button>

          <div className="flex items-center gap-3 text-sm font-bold text-[#111111]">
            <div className="w-9 h-9 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <span>Measurable results that matter</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
