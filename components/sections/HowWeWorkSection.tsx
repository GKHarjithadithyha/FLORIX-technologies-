"use client";

import React from "react";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import {
  MessageSquareText,
  Compass,
  Code2,
  Rocket,
  Wrench,
  TrendingUp,
  ArrowRight
} from "lucide-react";

export function HowWeWorkSection() {
  const steps = [
    {
      step: "01",
      title: "Consult",
      description: "We take the time to understand your business, challenges, technology landscape, and strategic growth goals.",
      icon: <MessageSquareText className="w-5 h-5" />
    },
    {
      step: "02",
      title: "Plan",
      description: "We develop a tailored technology roadmap outlining recommended architectures, milestones, and clear timelines.",
      icon: <Compass className="w-5 h-5" />
    },
    {
      step: "03",
      title: "Build",
      description: "Our specialists develop and configure your solution using modern frameworks, clean code, and security standards.",
      icon: <Code2 className="w-5 h-5" />
    },
    {
      step: "04",
      title: "Deploy",
      description: "Thorough testing and validation ensure a smooth, seamless transition into your daily business operations.",
      icon: <Rocket className="w-5 h-5" />
    },
    {
      step: "05",
      title: "Support",
      description: "Ongoing 24/7 monitoring, preventative maintenance, system updates, and dedicated technical helpdesk support.",
      icon: <Wrench className="w-5 h-5" />
    },
    {
      step: "06",
      title: "Grow",
      description: "Continuous optimization, scaling infrastructure, and introducing new digital capabilities as your venture expands.",
      icon: <TrendingUp className="w-5 h-5" />
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FCFDFD]" id="process">
      <Container>
        {/* Section Header */}
        <SectionHeading
          eyebrow="HOW WE WORK"
          title="A Proven Process That"
          highlightedText="Turns Ideas into Business Success"
          description="Every successful technology project begins with understanding the business behind it. We follow a structured, collaborative approach that ensures precision and long-term value."
        />

        {/* 6-Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {steps.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-[24px] border border-[#EAEAEA] p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 relative group"
            >
              {/* Step Number Top Badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-3xl font-black text-gray-200 group-hover:text-[#118A37]/30 transition-colors">
                  {item.step}
                </span>
                <div className="w-11 h-11 rounded-2xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center">
                  {item.icon}
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#111111] mb-3 group-hover:text-[#118A37] transition-colors">
                {item.title}
              </h3>

              <p className="text-sm text-[#5F6368] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Section CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-[24px] bg-white border border-[#EAEAEA] shadow-sm">
          <div>
            <h4 className="text-lg font-bold text-[#111111] mb-1">
              Ready to Start Your Technology Journey?
            </h4>
            <p className="text-sm text-[#5F6368]">
              Let&apos;s discuss your business goals and create a roadmap that transforms your operations.
            </p>
          </div>

          <Button href="/consultation" variant="primary" size="md" showArrow className="shrink-0">
            Schedule a Consultation
          </Button>
        </div>
      </Container>
    </section>
  );
}
