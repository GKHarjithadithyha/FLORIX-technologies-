"use client";

import React from "react";
import { Container } from "@/ui/Container";
import { Button } from "@/ui/Button";
import { Target, TrendingUp, Headphones } from "lucide-react";

export function FinalCallToActionSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 bg-gradient-emerald text-white">
      {/* Background Geometric Wireframe Cubes & Dotted Grids */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Dotted Matrix Grid */}
          <pattern id="dotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#80E39B" />
          </pattern>
          <rect width="200" height="200" fill="url(#dotGrid)" x="40" y="40" opacity="0.6" />
          <rect width="200" height="200" fill="url(#dotGrid)" x="85%" y="40" opacity="0.6" />

          {/* Wireframe Cubes */}
          <g stroke="#80E39B" strokeWidth="1.5" fill="none">
            <path d="M80 120 L130 90 L180 120 L130 150 Z" />
            <path d="M80 120 L80 170 L130 200 L130 150" />
            <path d="M180 120 L180 170 L130 200" />
          </g>

          <g stroke="#80E39B" strokeWidth="1.5" fill="none" transform="translate(850, 100)">
            <path d="M80 120 L130 90 L180 120 L130 150 Z" />
            <path d="M80 120 L80 170 L130 200 L130 150" />
            <path d="M180 120 L180 170 L130 200" />
          </g>
        </svg>
      </div>

      <Container className="relative z-10 text-center flex flex-col items-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#80E39B]" />
          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#80E39B]">
            READY TO MOVE FORWARD?
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#80E39B]" />
        </div>

        {/* Main Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.12] mb-6 max-w-3xl">
          Let&apos;s Build the Right <br />
          <span className="text-[#80E39B]">Technology</span> for Your Business
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mb-10">
          Share your goals, challenges and technology requirements with Florix experts and discover the right solutions for real business impact.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16">
          <Button href="/consultation" variant="primary" size="lg" showArrow className="w-full sm:w-auto">
            Get Free Consultation
          </Button>
          <Button href="/contact" variant="dark-cta" size="lg" showArrow className="w-full sm:w-auto">
            Contact Our Team
          </Button>
        </div>

        {/* 3 Bottom Value Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-white/15 w-full max-w-3xl">
          <div className="flex items-center justify-center gap-3">
            <div className="w-11 h-11 rounded-full bg-white/10 border border-[#80E39B]/30 flex items-center justify-center text-[#80E39B]">
              <Target className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold text-white">Business-focused approach</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-11 h-11 rounded-full bg-white/10 border border-[#80E39B]/30 flex items-center justify-center text-[#80E39B]">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold text-white">Scalable technology</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-11 h-11 rounded-full bg-white/10 border border-[#80E39B]/30 flex items-center justify-center text-[#80E39B]">
              <Headphones className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold text-white">Long-term support</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
