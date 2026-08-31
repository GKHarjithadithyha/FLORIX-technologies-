"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { DIVISIONS } from "@/data/servicesData";
import { DivisionGraphic } from "@/graphics/IsometricGraphics";
import { ArrowRight, Star } from "lucide-react";

export function OurServicesSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FCFDFD]" id="services">
      <Container>
        {/* Section Header */}
        <SectionHeading
          eyebrow="OUR SERVICES"
          title="Technology Expertise That"
          highlightedText="Powers Business Success"
          description="Florix Technologies brings deep expertise across technology domains to deliver integrated solutions that simplify operations, improve efficiency and drive growth."
        />

        {/* 2x2 Grid of Divisions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {DIVISIONS.map((division) => (
            <div
              key={division.id}
              className="bg-white rounded-[24px] border border-[#EAEAEA] p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div className="flex flex-col sm:flex-row items-start gap-6">
                {/* 3D Isometric Icon */}
                <div className="shrink-0">
                  <DivisionGraphic divisionId={division.id} className="w-20 h-20 sm:w-24 sm:h-24" />
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <div className="inline-block px-2.5 py-0.5 rounded-[8px] bg-[#EFFFF2] text-[#118A37] text-xs font-extrabold tracking-wider mb-2">
                    {division.id}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#111111] mb-2 group-hover:text-[#118A37] transition-colors">
                    {division.name}
                  </h3>

                  <p className="text-sm text-[#5F6368] leading-relaxed mb-4">
                    {division.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {division.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-medium rounded-lg bg-gray-50 text-gray-600 border border-gray-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Card Link */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-end">
                <Link
                  href={division.href}
                  className="inline-flex items-center text-sm font-bold text-[#118A37] hover:text-[#0D6B2B] group/link"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-[24px] bg-white border border-[#EAEAEA] shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#EFFFF2] border border-[#118A37]/30 flex items-center justify-center text-[#118A37] shrink-0">
              <Star className="w-6 h-6 fill-[#118A37]/20" />
            </div>
            <p className="text-base sm:text-lg font-bold text-[#111111]">
              One team. Multiple expertise. Complete technology solutions.
            </p>
          </div>

          <Button href="/services" variant="primary" size="md" showArrow className="shrink-0">
            Explore All Services
          </Button>
        </div>
      </Container>
    </section>
  );
}
