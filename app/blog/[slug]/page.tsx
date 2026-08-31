import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/ui/Container";
import { Button } from "@/ui/Button";
import { INSIGHTS, InsightArticle } from "@/data/insightsData";
import { Clock, Calendar, ArrowRight, ChevronRight, Layers, Sparkles } from "lucide-react";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: `${article.title} — Florix Insights`,
    description: article.description
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="py-10 sm:py-16">
      <Container>
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-8 overflow-x-auto">
          <Link href="/" className="hover:text-[#118A37]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/blog" className="hover:text-[#118A37]">Blog</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#118A37] font-semibold truncate">{article.title}</span>
        </div>

        {/* Article Reader Card */}
        <article className="max-w-4xl mx-auto bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-14 shadow-card mb-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="px-3 py-1 rounded-full bg-[#EFFFF2] text-[#118A37] text-xs font-bold">
              {article.category}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Calendar className="w-3.5 h-3.5" />
              <span>{article.date}</span>
            </div>
            <span className="text-gray-300">•</span>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tight leading-[1.15] mb-6">
            {article.title}
          </h1>

          <p className="text-lg text-[#5F6368] leading-relaxed mb-8 pb-8 border-b border-gray-100 font-medium">
            {article.description}
          </p>

          {/* Article Markdown-like Content */}
          <div className="prose prose-lg max-w-none text-[#111111] leading-relaxed space-y-6">
            {article.content.split("\n\n").map((paragraph, idx) => {
              if (paragraph.startsWith("### ")) {
                return (
                  <h3 key={idx} className="text-xl sm:text-2xl font-bold text-[#111111] mt-8 mb-3">
                    {paragraph.replace("### ", "")}
                  </h3>
                );
              }
              return (
                <p key={idx} className="text-base text-[#5F6368] leading-relaxed">
                  {paragraph.trim()}
                </p>
              );
            })}
          </div>

          {/* Related Cross-Links */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <h4 className="text-sm font-bold text-[#111111] mb-4">Related Services & Solutions:</h4>
            <div className="flex flex-wrap gap-3">
              {article.relatedServices.map((srv) => (
                <Link
                  key={srv}
                  href={`/services/${srv}`}
                  className="text-xs px-3.5 py-1.5 rounded-full bg-[#EFFFF2] text-[#118A37] font-semibold hover:bg-[#118A37] hover:text-white transition-colors"
                >
                  {srv.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </Link>
              ))}
              {article.relatedSolutions.map((sol) => (
                <Link
                  key={sol}
                  href={`/solutions/${sol}`}
                  className="text-xs px-3.5 py-1.5 rounded-full bg-gray-100 text-[#111111] font-semibold hover:bg-[#118A37] hover:text-white transition-colors"
                >
                  {sol.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </Link>
              ))}
            </div>
          </div>
        </article>

        {/* CTA Footer */}
        <div className="max-w-4xl mx-auto p-8 sm:p-10 rounded-[28px] bg-gradient-emerald text-white text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-3xl font-black mb-3">
            Want to Discuss This Strategy for Your Business?
          </h3>
          <p className="text-sm sm:text-base text-white/80 max-w-lg mb-6">
            Our experts provide strategic consulting to help you evaluate and adopt these technologies safely.
          </p>
          <Button href="/consultation" variant="primary" size="md" showArrow>
            Book Free Consultation
          </Button>
        </div>
      </Container>
    </div>
  );
}
