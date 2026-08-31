import React from "react";
import { Container } from "@/ui/Container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions governing the use of Florix Technologies services and website."
};

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-20">
      <Container>
        <div className="max-w-4xl mx-auto bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-14 shadow-card">
          <h1 className="text-3xl font-extrabold text-[#111111] mb-2">Terms and Conditions</h1>
          <p className="text-xs text-gray-400 mb-8">Last Updated: August 2026</p>

          <div className="prose prose-sm text-[#5F6368] space-y-6">
            <p>
              Welcome to Florix Technologies. By accessing our website, services, or requesting technical consultations, you agree to comply with and be bound by the following terms and conditions.
            </p>

            <h2 className="text-lg font-bold text-[#111111] mt-6">1. Professional Services & SLAs</h2>
            <p>
              All service deliverables, uptime guarantees, response times, and annual maintenance scopes are governed by individual Service Level Agreements (SLAs) executed between Florix Technologies and the client.
            </p>

            <h2 className="text-lg font-bold text-[#111111] mt-6">2. Intellectual Property</h2>
            <p>
              Custom software developed for clients becomes the proprietary intellectual property of the client upon full settlement of contracted milestone invoices, as defined in our project contracts.
            </p>

            <h2 className="text-lg font-bold text-[#111111] mt-6">3. Governing Jurisdiction</h2>
            <p>
              These terms are governed by and construed in accordance with the laws of India, under the jurisdiction of courts in Ernakulam, Kerala.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
