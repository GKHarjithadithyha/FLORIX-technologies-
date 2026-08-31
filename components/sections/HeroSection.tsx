"use client";

import React from "react";
import { Container } from "@/ui/Container";
import { Button } from "@/ui/Button";
import { CheckCircle2 } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-16 sm:pb-28 bg-[#FFFFFF] bg-[url('/images/hero-bg.png')] bg-no-repeat bg-right bg-cover lg:bg-[length:auto_100%]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[580px]">
          {/* Left Column: Headlines, Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10 py-4">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#118A37]">
                SMART TECHNOLOGY. REAL IMPACT.
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#111111] tracking-tight leading-[1.12] mb-6">
              Empowering <br />
              Businesses Through <br />
              <span className="text-[#118A37]">Smart Technology</span> <br />
              <span className="text-[#118A37]">Solutions</span>
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-[#5F6368] leading-relaxed max-w-xl mb-8">
              Florix Technologies helps businesses simplify operations, accelerate digital transformation, and unlock new growth opportunities through innovative technology solutions.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <Button href="/consultation" variant="primary" size="lg" showArrow>
                Get Free Consultation
              </Button>
              <Button href="/solutions" variant="secondary" size="lg" showArrow>
                Explore Solutions
              </Button>
            </div>

            {/* Trust Statement Card */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-[#EAEAEA] shadow-sm max-w-lg">
              <div className="w-12 h-12 rounded-2xl bg-[#EFFFF2] border border-[#118A37]/30 flex items-center justify-center shrink-0 text-[#118A37]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-[#111111]">
                  Trusted by businesses
                </span>
                <span className="text-xs text-[#5F6368] leading-normal">
                  to deliver reliable technology solutions that improve efficiency, strengthen digital capabilities, and support long-term growth.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual area showing the background graphic */}
          <div className="hidden lg:block lg:col-span-5 min-h-[400px]" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}
