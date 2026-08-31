"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { INSIGHTS, INSIGHTS_CATEGORIES } from "@/data/insightsData";
import { ArrowRight, Clock, Cpu, Cloud, Settings, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export function LatestInsightsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("AI & Automation");

  const filteredArticles = INSIGHTS.filter(
    (art) => selectedCategory === "All" || art.category === selectedCategory || INSIGHTS.length <= 3
  );

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "AI & Automation":
        return <Cpu className="w-4 h-4" />;
      case "Managed IT & Cloud":
        return <Cloud className="w-4 h-4" />;
      case "Business Automation":
        return <Settings className="w-4 h-4" />;
      default:
        return <Layers className="w-4 h-4" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FCFDFD]" id="insights">
      <Container>
        {/* Top Header with Split View All Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#118A37]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#118A37]">
                LATEST INSIGHTS
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#118A37]" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tight leading-[1.15]">
              Insights for a <br />
              <span className="text-[#118A37]">Smarter Digital Future</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#5F6368] leading-relaxed max-w-xl">
              Stay informed with expert perspectives, industry trends and practical insights to help your business adapt, innovate and lead in a digital-first world.
            </p>
          </div>

          <Link
            href="/blog"
            className="hidden md:inline-flex items-center text-sm font-bold text-[#118A37] hover:text-[#0D6B2B] group"
          >
            <span>View All Insights</span>
            <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Category Pills Filter Bar */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {INSIGHTS_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-5 py-2 text-xs sm:text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-200 cursor-pointer",
                  isActive
                    ? "bg-[#0D6B2B] text-white shadow-sm"
                    : "bg-white text-[#111111] border border-[#EAEAEA] hover:border-[#118A37]/30 hover:bg-[#EFFFF2]/50"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3 Insight Article Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div
              key={article.slug}
              className="bg-white rounded-[24px] border border-[#EAEAEA] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                {/* Visual Banner */}
                <div className="w-full h-48 bg-gradient-to-br from-[#1C2E24] to-[#0A110D] relative flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#118A37_1px,transparent_1px)] [background-size:16px_16px]" />
                  <div className="w-20 h-20 rounded-2xl bg-[#118A37]/20 border border-[#118A37]/40 flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {article.category === "AI & Automation" ? "🤖" : article.category === "Managed IT & Cloud" ? "☁️" : "⚙️"}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#118A37] uppercase tracking-wider mb-3">
                    {getCategoryIcon(article.category)}
                    <span>{article.category}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#111111] mb-3 group-hover:text-[#118A37] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed mb-6">
                    {article.description}
                  </p>
                </div>
              </div>

              {/* Bottom Card Meta & Read Link */}
              <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{article.readTime}</span>
                </div>

                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center text-xs font-bold text-[#118A37] hover:text-[#0D6B2B] group/link"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All Link */}
        <div className="mt-8 flex justify-center md:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-bold text-[#118A37]"
          >
            <span>View All Insights</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
