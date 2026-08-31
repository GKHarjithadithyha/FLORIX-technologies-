"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { INSIGHTS, INSIGHTS_CATEGORIES } from "@/data/insightsData";
import { Clock, ArrowRight, Search, Cpu, Cloud, Settings, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredArticles = INSIGHTS.filter((art) => {
    const matchesCategory = selectedCategory === "All" || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "AI & Automation": return <Cpu className="w-4 h-4" />;
      case "Managed IT & Cloud": return <Cloud className="w-4 h-4" />;
      case "Business Automation": return <Settings className="w-4 h-4" />;
      default: return <Layers className="w-4 h-4" />;
    }
  };

  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="FLORIX INSIGHTS & BLOG"
          title="Ideas, Guides & Technology Trends"
          highlightedText="Shaping Business Growth"
          description="Actionable knowledge, engineering architecture insights, and practical guides across AI, Cloud, Software, and Workplace Infrastructure."
        />

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory("All")}
              className={cn(
                "px-4 py-2 text-xs sm:text-sm font-semibold rounded-full whitespace-nowrap transition-all cursor-pointer",
                selectedCategory === "All"
                  ? "bg-[#0D6B2B] text-white shadow-sm"
                  : "bg-white text-[#111111] border border-[#EAEAEA] hover:bg-[#EFFFF2]"
              )}
            >
              All Topics
            </button>
            {INSIGHTS_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-4 py-2 text-xs sm:text-sm font-semibold rounded-full whitespace-nowrap transition-all cursor-pointer",
                    isActive
                      ? "bg-[#0D6B2B] text-white shadow-sm"
                      : "bg-white text-[#111111] border border-[#EAEAEA] hover:bg-[#EFFFF2]"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#EAEAEA] rounded-full pl-10 pr-4 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-2.5" />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-[24px] border border-[#EAEAEA]">
            <p className="text-gray-500 text-sm">No articles found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredArticles.map((article) => (
              <div
                key={article.slug}
                className="bg-white rounded-[24px] border border-[#EAEAEA] overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-full h-48 bg-gradient-to-br from-[#1C2E24] to-[#0A110D] relative flex items-center justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-[#118A37]/20 border border-[#118A37]/40 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      {article.category === "AI & Automation" ? "🤖" : article.category === "Managed IT & Cloud" ? "☁️" : "⚙️"}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#118A37] uppercase tracking-wider mb-3">
                      {getCategoryIcon(article.category)}
                      <span>{article.category}</span>
                    </div>

                    <h3 className="text-xl font-bold text-[#111111] mb-3 group-hover:text-[#118A37] transition-colors leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed mb-4">
                      {article.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readTime}</span>
                  </div>

                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center text-xs font-bold text-[#118A37] hover:text-[#0D6B2B]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
