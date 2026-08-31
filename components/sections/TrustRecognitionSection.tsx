"use client";

import React from "react";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { ShieldCheck, Handshake, Trophy, Briefcase, Cpu, Layers, Box } from "lucide-react";

export function TrustRecognitionSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-[#EAEAEA]">
      <Container>
        {/* Section Header */}
        <SectionHeading
          eyebrow="TRUSTED TECHNOLOGY PARTNER"
          title="Trusted by businesses."
          highlightedText="Driven by results."
          description="We partner with leading organizations and global technology providers to deliver secure, reliable and future-ready technology solutions."
        />

        {/* Client Logos Bar */}
        <div className="mb-16">
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="h-[1px] w-12 bg-[#118A37]/30" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#5F6368]">
              Our Clients & Partners
            </span>
            <span className="h-[1px] w-12 bg-[#118A37]/30" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-[#F9FAFB] border border-[#EAEAEA] hover:border-[#118A37]/30 hover:bg-[#EFFFF2]/40 transition-all duration-200"
              >
                <div className="w-8 h-8 rounded-lg bg-gray-300/60 flex items-center justify-center text-gray-600 font-black text-xs">
                  FLX
                </div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Partner {i}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Pillar Cards: Certifications, Partners, Recognition */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Card 1: Certifications */}
          <div className="bg-[#F9FAFB] rounded-[24px] border border-[#EAEAEA] p-8 flex flex-col justify-between hover:shadow-card transition-all">
            <div>
              <div className="w-14 h-14 rounded-full bg-[#EFFFF2] border border-[#118A37]/30 flex items-center justify-center text-[#118A37] mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-2">
                Certifications
              </h3>
              <p className="text-sm text-[#5F6368] leading-relaxed mb-6">
                Industry-standard certifications that reflect our commitment to quality, security and excellence.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200/60 text-[#118A37]">
              {[1, 2, 3, 4].map((badge) => (
                <div key={badge} className="w-8 h-8 rounded-lg bg-white border border-[#EAEAEA] flex items-center justify-center text-xs font-bold shadow-xs">
                  🛡️
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Technology Partners */}
          <div className="bg-[#F9FAFB] rounded-[24px] border border-[#EAEAEA] p-8 flex flex-col justify-between hover:shadow-card transition-all">
            <div>
              <div className="w-14 h-14 rounded-full bg-[#EFFFF2] border border-[#118A37]/30 flex items-center justify-center text-[#118A37] mb-6">
                <Handshake className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-2">
                Technology Partners
              </h3>
              <p className="text-sm text-[#5F6368] leading-relaxed mb-6">
                Strategic partnerships with leading technology providers enabling us to deliver exceptional solutions.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200/60 text-[#118A37]">
              {[1, 2, 3, 4].map((partner) => (
                <div key={partner} className="w-8 h-8 rounded-lg bg-white border border-[#EAEAEA] flex items-center justify-center text-xs font-bold shadow-xs">
                  ☁️
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Industry Recognition */}
          <div className="bg-[#F9FAFB] rounded-[24px] border border-[#EAEAEA] p-8 flex flex-col justify-between hover:shadow-card transition-all">
            <div>
              <div className="w-14 h-14 rounded-full bg-[#EFFFF2] border border-[#118A37]/30 flex items-center justify-center text-[#118A37] mb-6">
                <Trophy className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-2">
                Industry Recognition
              </h3>
              <p className="text-sm text-[#5F6368] leading-relaxed mb-6">
                Recognized for innovation, client impact and excellence in technology and business transformation.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200/60 text-[#118A37]">
              {[1, 2, 3, 4].map((rec) => (
                <div key={rec} className="w-8 h-8 rounded-lg bg-white border border-[#EAEAEA] flex items-center justify-center text-xs font-bold shadow-xs">
                  🏆
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Key Business Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-[#EAEAEA]">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#EFFFF2] flex items-center justify-center text-[#118A37] mb-3">
              <Briefcase className="w-5 h-5" />
            </div>
            <span className="text-3xl sm:text-4xl font-extrabold text-[#118A37] mb-1">250+</span>
            <span className="text-sm font-bold text-[#111111] mb-1">Projects Delivered</span>
            <span className="text-xs text-[#5F6368]">Across diverse industries and business sizes</span>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#EFFFF2] flex items-center justify-center text-[#118A37] mb-3">
              <Cpu className="w-5 h-5" />
            </div>
            <span className="text-3xl sm:text-4xl font-extrabold text-[#118A37] mb-1">120+</span>
            <span className="text-sm font-bold text-[#111111] mb-1">Technology Services</span>
            <span className="text-xs text-[#5F6368]">Covering modern business and IT needs</span>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#EFFFF2] flex items-center justify-center text-[#118A37] mb-3">
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-3xl sm:text-4xl font-extrabold text-[#118A37] mb-1">25+</span>
            <span className="text-sm font-bold text-[#111111] mb-1">Technology Areas</span>
            <span className="text-xs text-[#5F6368]">Expertise across platforms, cloud, data & AI</span>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-[#EFFFF2] flex items-center justify-center text-[#118A37] mb-3">
              <Box className="w-5 h-5" />
            </div>
            <span className="text-3xl sm:text-4xl font-extrabold text-[#118A37] mb-1">40+</span>
            <span className="text-sm font-bold text-[#111111] mb-1">Business Solutions</span>
            <span className="text-xs text-[#5F6368]">Industry-focused solution packages</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
