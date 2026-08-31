"use client";

import React from "react";
import { Container } from "@/ui/Container";
import { Button } from "@/ui/Button";
import { WhyFlorixCenterGraphic } from "@/graphics/IsometricGraphics";
import {
  ShieldCheck,
  TrendingUp,
  Headphones,
  Puzzle,
  Target,
  Cpu,
  Maximize2,
  Users,
  Sparkles
} from "lucide-react";

export function WhyChooseFlorixSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-[#EAEAEA]" id="why-florix">
      <Container>
        {/* Top Eyebrow */}
        <div className="flex items-center justify-start gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#118A37]" />
          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#118A37]">
            WHY CHOOSE FLORIX
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#118A37]" />
        </div>

        {/* 3-Column Layout: Left Copy + Center Graphic + Right Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Headlines & Pillars (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111111] tracking-tight leading-[1.12] mb-6">
              Technology That <br />
              <span className="text-[#118A37]">Works for</span> <br />
              <span className="text-[#118A37]">Your Business</span>
            </h2>

            <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed mb-4">
              Florix Technologies combines deep technical expertise with a business-first mindset to deliver practical, scalable and innovative technology solutions that drive real results.
            </p>

            <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed mb-8">
              We go beyond technology — we become your long-term partner in growth, building solutions that evolve with your business.
            </p>

            <Button href="/about" variant="primary" size="md" showArrow className="mb-10">
              Why Florix
            </Button>

            {/* 3 Quick Value Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 pt-6 border-t border-gray-100 w-full">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#111111]">Trusted Partner</h4>
                  <p className="text-[11px] text-[#5F6368]">Reliability you can count on</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#111111]">Business Impact</h4>
                  <p className="text-[11px] text-[#5F6368]">Solutions that drive measurable results</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                  <Headphones className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#111111]">Always With You</h4>
                  <p className="text-[11px] text-[#5F6368]">Support that stays one step ahead</p>
                </div>
              </div>
            </div>
          </div>

          {/* Center Column: 3D Orbital Hub (4 cols) */}
          <div className="lg:col-span-4 flex justify-center items-center py-6">
            <WhyFlorixCenterGraphic />
          </div>

          {/* Right Column: 6 Value Cards (4 cols, 2-column subgrid) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#EAEAEA] hover:border-[#118A37]/30 hover:bg-white transition-all shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-2">
                <Puzzle className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-[#111111] mb-1">End-to-End Technology Partner</h4>
              <p className="text-xs text-[#5F6368] leading-relaxed">
                We cover every layer of your technology needs — strategy, implementation, management and support.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#EAEAEA] hover:border-[#118A37]/30 hover:bg-white transition-all shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-2">
                <Target className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-[#111111] mb-1">Business-First Approach</h4>
              <p className="text-xs text-[#5F6368] leading-relaxed">
                We align technology with your business goals to solve real challenges and unlock new opportunities.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#EAEAEA] hover:border-[#118A37]/30 hover:bg-white transition-all shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-2">
                <Cpu className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-[#111111] mb-1">AI-Driven Innovation</h4>
              <p className="text-xs text-[#5F6368] leading-relaxed">
                We leverage AI and automation to modernize operations and deliver smarter, faster outcomes.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#EAEAEA] hover:border-[#118A37]/30 hover:bg-white transition-all shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-2">
                <Maximize2 className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-[#111111] mb-1">Scalable & Future-Ready</h4>
              <p className="text-xs text-[#5F6368] leading-relaxed">
                Our solutions are built to scale seamlessly and adapt to your evolving business needs.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#EAEAEA] hover:border-[#118A37]/30 hover:bg-white transition-all shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-2">
                <Headphones className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-[#111111] mb-1">Dedicated Support & Partnership</h4>
              <p className="text-xs text-[#5F6368] leading-relaxed">
                We provide proactive support and build lasting partnerships focused on your success.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-[#EAEAEA] hover:border-[#118A37]/30 hover:bg-white transition-all shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-2">
                <Users className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-[#111111] mb-1">One Team, Multiple Expertise</h4>
              <p className="text-xs text-[#5F6368] leading-relaxed">
                Our multidisciplinary team brings diverse skills together to deliver comprehensive solutions.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
