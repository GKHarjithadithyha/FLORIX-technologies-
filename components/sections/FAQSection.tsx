"use client";

import React, { useState } from "react";
import { Container } from "@/ui/Container";
import { Button } from "@/ui/Button";
import { FAQGraphic } from "@/graphics/IsometricGraphics";
import { FAQS, FAQ_CATEGORIES, FAQItem } from "@/data/faqData";
import { Plus, Minus, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQSection() {
  const [activeCategory, setActiveCategory] = useState<string>("General");
  const [openFaqId, setOpenFaqId] = useState<string>("gen-1");

  const filteredFaqs = FAQS.filter((faq) => faq.category === activeCategory);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? "" : id);
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-y border-[#EAEAEA]" id="faqs">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Headline & 3D Graphic (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#118A37]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#118A37]">
                FAQ
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#118A37]" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111111] tracking-tight leading-[1.12] mb-4">
              Frequently <br />
              Asked <br />
              <span className="text-[#118A37]">Questions</span>
            </h2>

            <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed mb-8 max-w-md">
              Clear answers to common questions about our services, solutions and engagement process.
            </p>

            <div className="hidden lg:flex justify-center w-full pt-4">
              <FAQGraphic />
            </div>
          </div>

          {/* Right Column: Categories, Accordions & Callout (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {FAQ_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => {
                      setActiveCategory(category);
                      const firstInCategory = FAQS.find((f) => f.category === category);
                      if (firstInCategory) setOpenFaqId(firstInCategory.id);
                    }}
                    className={cn(
                      "px-4 py-2 text-xs sm:text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-200 cursor-pointer",
                      isActive
                        ? "bg-[#0D6B2B] text-white shadow-sm"
                        : "bg-[#F9FAFB] text-[#111111] border border-[#EAEAEA] hover:bg-[#EFFFF2]"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Accordion List */}
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={cn(
                      "rounded-2xl border transition-all duration-200 overflow-hidden",
                      isOpen
                        ? "bg-[#FCFDFD] border-[#118A37] border-l-4 shadow-sm"
                        : "bg-white border-[#EAEAEA] hover:border-gray-300"
                    )}
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between p-5 text-left cursor-pointer gap-4"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={cn(
                          "text-sm sm:text-base font-bold",
                          isOpen ? "text-[#118A37]" : "text-[#111111]"
                        )}
                      >
                        {faq.question}
                      </span>
                      <div
                        className={cn(
                          "w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors",
                          isOpen ? "bg-[#EFFFF2] text-[#118A37]" : "text-gray-400"
                        )}
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-0 text-xs sm:text-sm text-[#5F6368] leading-relaxed border-t border-gray-100/60 mt-1 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Support Callout Card */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-[#EFFFF2]/60 border border-[#118A37]/20 mt-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-white text-[#118A37] border border-[#118A37]/30 flex items-center justify-center shrink-0 shadow-xs">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111111]">
                    Still have questions?
                  </h4>
                  <p className="text-xs text-[#5F6368]">
                    Our experts are here to help you find the right solution for your business.
                  </p>
                </div>
              </div>

              <Button href="/contact" variant="primary" size="sm" showArrow className="shrink-0">
                Talk to Our Experts
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
