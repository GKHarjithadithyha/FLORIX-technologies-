"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { INDUSTRIES } from "@/data/industriesData";
import {
  Building2,
  HeartPulse,
  GraduationCap,
  ShoppingCart,
  Factory,
  Hotel,
  Briefcase,
  ChevronRight,
  Settings,
  TrendingUp,
  PieChart,
  ShieldCheck,
  Lightbulb,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

export function IndustriesWeServeSection() {
  const [activeSlug, setActiveSlug] = useState<string>("corporate-smes");

  const activeIndustry = INDUSTRIES.find((ind) => ind.slug === activeSlug) || INDUSTRIES[0];

  const getIndustryIcon = (slug: string) => {
    switch (slug) {
      case "corporate-smes":
        return <Building2 className="w-5 h-5" />;
      case "healthcare":
        return <HeartPulse className="w-5 h-5" />;
      case "education":
        return <GraduationCap className="w-5 h-5" />;
      case "retail-ecommerce":
        return <ShoppingCart className="w-5 h-5" />;
      case "manufacturing-industrial":
        return <Factory className="w-5 h-5" />;
      case "hospitality-tourism":
        return <Hotel className="w-5 h-5" />;
      case "professional-services":
        return <Briefcase className="w-5 h-5" />;
      default:
        return <Building2 className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FCFDFD]" id="industries">
      <Container>
        {/* Section Header */}
        <SectionHeading
          eyebrow="INDUSTRIES WE SERVE"
          title="Technology Solutions for"
          highlightedText="Every Business Environment"
          description="Every industry has unique challenges and opportunities. Florix Technologies adapts the right mix of technology, expertise and innovation to help businesses operate smarter, deliver better, and grow stronger."
        />

        {/* Interactive Split Tabs and Featured Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left: Dynamic Featured Industry Card (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-[24px] border border-[#EAEAEA] p-8 sm:p-10 shadow-card flex flex-col justify-between min-h-[500px]">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFFFF2] text-[#118A37] text-xs font-bold tracking-wider mb-4 border border-[#118A37]/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>FEATURED INDUSTRY</span>
              </div>

              {/* Title & Tagline */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-3">
                {activeIndustry.name}
              </h3>
              <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed mb-8 max-w-2xl">
                {activeIndustry.tagline}
              </p>

              {/* 4 Feature Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                    <Settings className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">Operational Efficiency</h4>
                    <p className="text-xs text-[#5F6368]">Automate processes and improve staff productivity</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">Scalable Technology</h4>
                    <p className="text-xs text-[#5F6368]">Solutions that grow seamlessly with your business</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                    <PieChart className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">Data-Driven Decisions</h4>
                    <p className="text-xs text-[#5F6368]">Leverage analytics for smarter business outcomes</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">Secure & Reliable</h4>
                    <p className="text-xs text-[#5F6368]">Enterprise-grade security, compliance and uptime</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="pt-6 border-t border-gray-100 flex items-center">
              <Button href={`/industries/${activeIndustry.slug}`} variant="primary" size="md" showArrow>
                Explore Industry Solutions
              </Button>
            </div>
          </div>

          {/* Right: Vertical Industry Tabs List (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {INDUSTRIES.map((industry) => {
              const isActive = industry.slug === activeSlug;
              return (
                <button
                  key={industry.slug}
                  onClick={() => setActiveSlug(industry.slug)}
                  className={cn(
                    "w-full flex items-center justify-between p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer",
                    isActive
                      ? "bg-[#0D6B2B] text-white shadow-md"
                      : "bg-white text-[#111111] hover:bg-[#EFFFF2]/60 border border-[#EAEAEA]"
                  )}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center",
                        isActive ? "bg-white/20 text-white" : "bg-[#EFFFF2] text-[#118A37]"
                      )}
                    >
                      {getIndustryIcon(industry.slug)}
                    </div>
                    <span className="text-sm font-bold">{industry.name}</span>
                  </div>

                  <ChevronRight
                    className={cn(
                      "w-4 h-4 transition-transform",
                      isActive ? "text-white translate-x-1" : "text-gray-400"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Industry Metrics Summary Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8 rounded-[24px] bg-white border border-[#EAEAEA] shadow-sm items-center">
          <div className="md:col-span-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#111111]">
                Industry-focused solutions. Measurable impact.
              </h4>
              <p className="text-xs text-[#5F6368]">
                We understand your industry and deliver technology solutions that solve real business challenges.
              </p>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t md:border-t-0 md:border-l border-gray-200/60 pt-4 md:pt-0 md:pl-6 text-center">
            <div>
              <span className="text-xl font-extrabold text-[#118A37] block">7+</span>
              <span className="text-[11px] font-bold text-gray-600">Industries Served</span>
            </div>
            <div>
              <span className="text-xl font-extrabold text-[#118A37] block">Tailored</span>
              <span className="text-[11px] font-bold text-gray-600">Industry Solutions</span>
            </div>
            <div>
              <span className="text-xl font-extrabold text-[#118A37] block">Proven</span>
              <span className="text-[11px] font-bold text-gray-600">Tech Expertise</span>
            </div>
            <div>
              <span className="text-xl font-extrabold text-[#118A37] block">Measurable</span>
              <span className="text-[11px] font-bold text-gray-600">Outcomes</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
