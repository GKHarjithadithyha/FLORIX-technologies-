"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { MessageSquare, Search, ThumbsUp, MessageCircle, HelpCircle, Sparkles, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

const COMMUNITY_TOPICS = [
  {
    id: "topic-1",
    title: "Best practices for setting up Microsoft 365 MFA and Conditional Access for remote teams?",
    category: "Managed IT & Cloud",
    author: "Enterprise Architect",
    date: "2 days ago",
    replies: 12,
    upvotes: 34,
    content: "When migrating 150+ users from legacy exchange to Microsoft 365, what is the best rollout strategy for enforcing MFA without locking out remote users?"
  },
  {
    id: "topic-2",
    title: "How to estimate hardware redundancy and UPS power sizing for a 50-workstation clinic?",
    category: "Hardware & Infrastructure",
    author: "Healthcare IT Lead",
    date: "4 days ago",
    replies: 8,
    upvotes: 21,
    content: "We are expanding a multi-specialty diagnostic clinic and need guidance on network rack placement and uninterrupted power supply requirements."
  },
  {
    id: "topic-3",
    title: "Connecting custom Next.js e-commerce checkout with localized POS inventory APIs",
    category: "Digital & Software",
    author: "Software Dev Lead",
    date: "1 week ago",
    replies: 19,
    upvotes: 45,
    content: "Looking for recommendations on webhook retry mechanisms when syncing stock quantities between physical store registers and online cart sessions."
  },
  {
    id: "topic-4",
    title: "Which generative AI models are most cost-effective for 24/7 customer service automation?",
    category: "AI & Automation",
    author: "Product Manager",
    date: "1 week ago",
    replies: 15,
    upvotes: 39,
    content: "Evaluating token costs vs latency for customer support chatbots handling WhatsApp queries in English and regional languages."
  }
];

export default function FlorixConnectPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [search, setSearch] = useState<string>("");

  const categories = ["All", "Managed IT & Cloud", "Digital & Software", "Hardware & Infrastructure", "AI & Automation"];

  const filteredTopics = COMMUNITY_TOPICS.filter((t) => {
    const matchesCat = activeCategory === "All" || t.category === activeCategory;
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.content.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="FLORIX CONNECT"
          title="Community Q&A & Technical"
          highlightedText="Discussion Hub"
          description="Connect with Florix engineers, technology leaders, and business peers. Ask questions, explore technical discussions, and share implementation experiences."
        />

        {/* Search & New Question Action */}
        <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-6 sm:p-8 shadow-card mb-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:flex-grow">
              <input
                type="text"
                placeholder="Search technical discussions, questions or topics..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-full pl-11 pr-4 py-3 text-xs sm:text-sm text-[#111111] focus:outline-none focus:border-[#118A37]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
            </div>

            <Button href="/contact" variant="primary" size="md" showArrow className="shrink-0 w-full sm:w-auto">
              Ask a Question
            </Button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 text-xs sm:text-sm font-semibold rounded-full whitespace-nowrap transition-all cursor-pointer",
                activeCategory === cat
                  ? "bg-[#0D6B2B] text-white shadow-sm"
                  : "bg-white text-[#111111] border border-[#EAEAEA] hover:bg-[#EFFFF2]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Discussions List */}
        <div className="space-y-4 mb-16">
          {filteredTopics.map((topic) => (
            <div
              key={topic.id}
              className="bg-white rounded-[24px] border border-[#EAEAEA] p-6 sm:p-8 shadow-xs hover:border-[#118A37]/30 hover:shadow-card transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="px-2.5 py-0.5 rounded bg-[#EFFFF2] text-[#118A37] text-[11px] font-bold">
                  {topic.category}
                </span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-500 font-medium">Posted by {topic.author}</span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-400">{topic.date}</span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#111111] mb-2 hover:text-[#118A37] transition-colors cursor-pointer">
                {topic.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed mb-6">
                {topic.content}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-xs text-gray-500">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 hover:text-[#118A37] cursor-pointer">
                    <ThumbsUp className="w-4 h-4 text-[#118A37]" />
                    <span>{topic.upvotes} Upvotes</span>
                  </span>
                  <span className="flex items-center gap-1.5 hover:text-[#118A37] cursor-pointer">
                    <MessageCircle className="w-4 h-4 text-[#118A37]" />
                    <span>{topic.replies} Replies</span>
                  </span>
                </div>

                <Link
                  href="/contact"
                  className="text-xs font-bold text-[#118A37] hover:text-[#0D6B2B]"
                >
                  Join Discussion →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Footer */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-4xl font-black mb-3">
            Need Direct Engineering Guidance?
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mb-8">
            Schedule a 1-on-1 architecture session with our solution architects to review your technical requirements.
          </p>
          <Button href="/consultation" variant="primary" size="lg" showArrow>
            Schedule Free Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
