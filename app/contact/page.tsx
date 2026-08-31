"use client";

import React, { useState } from "react";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  MessageSquare,
  ShieldCheck
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    serviceInterest: "Managed IT & Cloud",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="Connect with Our"
          highlightedText="Technology Experts"
          description="Whether you have an immediate technical challenge or are planning a strategic digital transformation, our team is here to assist you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Left Column: Office Details & Contact Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-[28px] border border-[#EAEAEA] p-8 shadow-card">
              <h2 className="text-xl font-bold text-[#111111] mb-6 pb-3 border-b border-gray-100">
                Headquarters
              </h2>

              <ul className="space-y-6 text-sm">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#111111]">Florix Technologies</h3>
                    <p className="text-xs text-[#5F6368] leading-relaxed mt-1">
                      1st Floor, 53/200, UDAYA Buildings, Vytilla, Kochi, Ernakulam, Kerala 682019, India
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#111111]">Direct Phone Line</h3>
                    <a href="tel:+918797434038" className="text-xs text-[#118A37] font-semibold hover:underline block mt-1">
                      +91 87 97 43 40 38
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#111111]">Official Email</h3>
                    <a href="mailto:info@florix.in" className="text-xs text-[#118A37] font-semibold hover:underline block mt-1">
                      info@florix.in
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EFFFF2] text-[#118A37] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#111111]">Working Hours</h3>
                    <p className="text-xs text-[#5F6368] mt-1">
                      Monday – Friday : 9:00 AM – 6:00 PM<br />
                      Saturday – Sunday : Closed
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Quick Response Assurance Card */}
            <div className="p-6 rounded-[24px] bg-[#EFFFF2]/80 border border-[#118A37]/30 flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-[#118A37] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-[#111111]">Rapid Response Commitment</h4>
                <p className="text-xs text-[#5F6368] leading-relaxed mt-1">
                  All enterprise enquiries submitted during business hours receive a response from a technical lead within 2 hours.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-12 shadow-card">
            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-[#111111] mb-2">
                  Thank You for Contacting Florix
                </h3>
                <p className="text-sm text-[#5F6368] max-w-md mb-8">
                  Your message has been received by our technical team. A solution specialist will reach out to you shortly at {formData.email}.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="primary" size="md">
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#111111] mb-2">Send an Enquiry</h3>
                  <p className="text-xs text-[#5F6368] mb-6">
                    Fill out the form below and let us know how we can support your business.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Menon"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-1.5">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Health"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1.5">
                    Primary Area of Interest
                  </label>
                  <select
                    value={formData.serviceInterest}
                    onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                    className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                  >
                    <option value="Managed IT & Cloud">Managed IT & Cloud Solutions (D01)</option>
                    <option value="Digital & Software">Digital & Software Solutions (D02)</option>
                    <option value="Hardware Infrastructure">Hardware & Workplace Setup (D03)</option>
                    <option value="Professional IT Training">Professional IT Programs (D04)</option>
                    <option value="Business Solution Package">Complete Business Solution Package</option>
                    <option value="Other Technical Query">Other Technical Query</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1.5">
                    Project Details / Challenges *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your current technology setup, requirements or goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl p-4 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" showArrow className="w-full">
                  Submit Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
