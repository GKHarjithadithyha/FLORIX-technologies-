import React from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import {
  Target,
  Eye,
  ShieldCheck,
  Zap,
  Users,
  Compass,
  CheckCircle2,
  Building2,
  Award
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Corporate Overview & Story",
  description: "Learn about Florix Technologies' mission, vision, values, leadership, and our multidisciplinary approach to enterprise digital transformation."
};

export default function AboutPage() {
  const values = [
    {
      title: "Business-First Innovation",
      description: "We don't implement technology for its own sake. Every recommendation is anchored in measurable operational impact and business growth.",
      icon: <Target className="w-5 h-5" />
    },
    {
      title: "Technical Excellence & Security",
      description: "We engineer systems with uncompromising standards of security, resilience, clean code, and zero-trust data protection.",
      icon: <ShieldCheck className="w-5 h-5" />
    },
    {
      title: "End-to-End Accountability",
      description: "From physical network cabling and server racks to cloud microservices and AI chatbots, we take full single-point responsibility.",
      icon: <Zap className="w-5 h-5" />
    },
    {
      title: "Long-Term Partnership",
      description: "Our engagement doesn't end at deployment. We stand beside our clients with ongoing SLA support, proactive monitoring, and growth consulting.",
      icon: <Users className="w-5 h-5" />
    }
  ];

  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="ABOUT FLORIX TECHNOLOGIES"
          title="Building Smarter Businesses Through"
          highlightedText="Integrated Technology"
          description="Florix Technologies is an end-to-end technology solutions company dedicated to helping organizations modernize, automate, and scale with confidence."
        />

        {/* Company Overview Card */}
        <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-12 shadow-card mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-4">
                Our Story & Purpose
              </h2>
              <p className="text-base text-[#5F6368] leading-relaxed mb-4">
                Most organizations struggle with technological fragmentation: working with one vendor for IT support, another for website design, a third for cloud hosting, and another for physical office hardware. This creates finger-pointing, security vulnerabilities, and bloated overhead.
              </p>
              <p className="text-base text-[#5F6368] leading-relaxed mb-6">
                Florix Technologies was founded to eliminate this complexity by uniting all four pillars of enterprise technology under one roof: **Managed IT & Cloud**, **Digital & Software**, **PC Station Hardware Infrastructure**, and **Professional IT Programs**.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div>
                  <span className="text-3xl font-black text-[#118A37] block">250+</span>
                  <span className="text-xs font-bold text-gray-500">Enterprise Projects Delivered</span>
                </div>
                <div>
                  <span className="text-3xl font-black text-[#118A37] block">99.9%</span>
                  <span className="text-xs font-bold text-gray-500">SLA Support Uptime</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-[#EFFFF2] to-[#D1EBD6] p-8 rounded-[24px] border border-[#118A37]/20 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#118A37] uppercase tracking-wider block mb-2">
                  Headquarters
                </span>
                <h3 className="text-xl font-bold text-[#111111] mb-2">Kochi, Kerala, India</h3>
                <p className="text-xs text-[#5F6368] leading-relaxed mb-6">
                  1st Floor, 53/200, UDAYA Buildings, Vytilla, Kochi, Ernakulam, Kerala 682019
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/80 border border-white/60">
                <span className="text-xs font-bold text-[#111111] block mb-1">Global Delivery Standards</span>
                <span className="text-[11px] text-[#5F6368]">Operating across regional SMEs, national enterprises, and international clients.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-8 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-[#111111] mb-3">Our Mission</h3>
            <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed">
              To empower organizations of all sizes with practical, secure, and future-ready technology solutions that simplify operations, eliminate downtime, and accelerate sustainable business growth.
            </p>
          </div>

          <div className="bg-[#FCFDFD] rounded-[24px] border border-[#EAEAEA] p-8 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-6">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-[#111111] mb-3">Our Vision</h3>
            <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed">
              To be the most trusted end-to-end technology partner for enterprises, recognized globally for combining deep engineering excellence with an unwavering business-first approach.
            </p>
          </div>
        </div>

        {/* Core Values Grid */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-[#111111] mb-3">Our Core Values</h2>
            <p className="text-sm text-[#5F6368]">The foundational principles that guide our engineers, consultants, and leadership every day.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => (
              <div key={idx} className="bg-white rounded-[20px] border border-[#EAEAEA] p-6 shadow-xs hover:border-[#118A37]/30 transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-4">
                  {v.icon}
                </div>
                <h3 className="text-base font-bold text-[#111111] mb-2">{v.title}</h3>
                <p className="text-xs text-[#5F6368] leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-4xl font-black mb-3">
            Partner with Florix Technologies
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Experience the clarity, speed, and reliability of working with an integrated technology partner.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Schedule Free Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
