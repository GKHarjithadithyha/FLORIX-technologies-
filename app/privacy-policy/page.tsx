import React from "react";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and data governance principles for Florix Technologies."
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 sm:py-20">
      <Container>
        <div className="max-w-4xl mx-auto bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-14 shadow-card">
          <h1 className="text-3xl font-extrabold text-[#111111] mb-2">Privacy Policy</h1>
          <p className="text-xs text-gray-400 mb-8">Last Updated: August 2026</p>

          <div className="prose prose-sm text-[#5F6368] space-y-6">
            <p>
              Florix Technologies (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to safeguarding the privacy and security of your personal and enterprise information. This Privacy Policy outlines our practices regarding data collection, processing, and protection.
            </p>

            <h2 className="text-lg font-bold text-[#111111] mt-6">1. Information We Collect</h2>
            <p>
              We collect information provided directly when you submit enquiries, book consultations, or interact with our services. This includes your name, corporate email address, telephone number, organization name, and project requirements.
            </p>

            <h2 className="text-lg font-bold text-[#111111] mt-6">2. Use of Information</h2>
            <p>
              Your data is utilized exclusively to respond to your technical requests, deliver contracted managed IT or software solutions, and provide periodic enterprise insights. We never sell or license client data to third parties.
            </p>

            <h2 className="text-lg font-bold text-[#111111] mt-6">3. Enterprise Data Security</h2>
            <p>
              We implement multi-layered encryption, access controls, and secure server environments complying with industry cybersecurity best practices.
            </p>

            <h2 className="text-lg font-bold text-[#111111] mt-6">4. Contact Us</h2>
            <p>
              For privacy-related inquiries, contact our data protection officer at <a href="mailto:info@florix.in" className="text-[#118A37] font-semibold">info@florix.in</a> or visit our headquarters in Kochi, Kerala.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
