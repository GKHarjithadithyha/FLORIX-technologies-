import React from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { FAQS } from "@/data/faqData";
import { FileText, Download, BookOpen, HelpCircle, CheckCircle2, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources, Catalogue & Guides",
  description: "Download Florix Technologies' official Enterprise Service Catalogue, Company Brochure, technical whitepapers, and review detailed FAQs."
};

export default function ResourcesPage() {
  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="RESOURCES & DOCUMENTATION"
          title="Technical Catalogues, Brochures"
          highlightedText="& Knowledge Base"
          description="Access official Florix Technologies resources, comprehensive service documentation, solution briefs, and enterprise FAQs."
        />

        {/* Downloadable Resources Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" id="catalogue">
          {/* Catalogue Card */}
          <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-10 shadow-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-6">
                <FileText className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#118A37] block mb-2">
                Official Reference Document
              </span>
              <h2 className="text-2xl font-bold text-[#111111] mb-3">
                Enterprise Service Catalogue (2026 Edition)
              </h2>
              <p className="text-sm text-[#5F6368] leading-relaxed mb-6">
                Complete technical reference document detailing all 4 business divisions, 25+ service lines, SLA commitments, hardware procurement specs, and cloud architecture options.
              </p>
              <ul className="space-y-2 text-xs text-gray-600 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#118A37]" />
                  <span>Full capabilities breakdown across Managed IT, Software & Hardware</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#118A37]" />
                  <span>SLA response tiers & annual maintenance contract (AMC) scopes</span>
                </li>
              </ul>
            </div>

            <Button href="/services" variant="primary" size="md" showArrow>
              Explore Catalogue Online
            </Button>
          </div>

          {/* Company Brochure Card */}
          <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-10 shadow-card flex flex-col justify-between" id="brochure">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#118A37] block mb-2">
                Corporate Brochure
              </span>
              <h2 className="text-2xl font-bold text-[#111111] mb-3">
                Florix Technologies Corporate Overview
              </h2>
              <p className="text-sm text-[#5F6368] leading-relaxed mb-6">
                Executive summary of Florix Technologies&apos; value proposition, business solution packages, industry vertical solutions, and engagement methodology.
              </p>
              <ul className="space-y-2 text-xs text-gray-600 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#118A37]" />
                  <span>Business solution packages for startups, SMEs & enterprises</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#118A37]" />
                  <span>Case study highlights and client outcomes</span>
                </li>
              </ul>
            </div>

            <Button href="/solutions" variant="secondary" size="md" showArrow>
              Explore Business Solutions
            </Button>
          </div>
        </div>

        {/* Master FAQ Repository */}
        <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-12 shadow-card mb-16" id="faqs">
          <div className="flex items-center gap-3 mb-8">
            <HelpCircle className="w-7 h-7 text-[#118A37]" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111111]">
              Knowledge Base & Master FAQs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FAQS.map((faq) => (
              <div key={faq.id} className="p-6 rounded-2xl bg-[#FCFDFD] border border-[#EAEAEA]">
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#EFFFF2] text-[#118A37] mb-2 inline-block">
                  {faq.category}
                </span>
                <h3 className="text-base font-bold text-[#111111] mb-2">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Consultation CTA */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-4xl font-black mb-3">
            Have Questions About Our Solutions?
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Our technology consultants are ready to provide custom documentation, architecture reviews, and cost estimates.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Schedule Free Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
