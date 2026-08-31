"use client";

import React, { useState } from "react";
import { Container } from "@/ui/Container";
import { SectionHeading } from "@/ui/SectionHeading";
import { Button } from "@/ui/Button";
import { INDUSTRIES } from "@/data/industriesData";
import { DIVISIONS, SERVICES } from "@/data/servicesData";
import { SOLUTIONS } from "@/data/solutionsData";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Building2,
  Layers,
  FileText,
  User,
  Sparkles,
  Calendar,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ConsultationPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    industry: "corporate-smes",
    interestType: "solution", // "solution" | "service"
    selectedItem: "startup-launch-solution",
    projectScope: "New project from scratch",
    timeline: "Within 1 month",
    budget: "Standard / Growth",
    details: "",
    name: "",
    email: "",
    phone: "",
    company: "",
    preferredTime: "Morning (9 AM - 12 PM)"
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const steps = [
    { num: 1, label: "Select Industry" },
    { num: 2, label: "Choose Solution / Service" },
    { num: 3, label: "Project Scope" },
    { num: 4, label: "Contact Details" },
    { num: 5, label: "Review & Submit" }
  ];

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-20">
      <Container>
        {/* Page Header */}
        <SectionHeading
          eyebrow="BUSINESS CONSULTATION"
          title="Get a Tailored Strategy & Roadmap"
          highlightedText="For Your Business"
          description="Tell us about your organization and requirements. Our technology specialists will prepare a customized proposal, architecture review, and deployment plan."
        />

        {isSubmitted ? (
          /* Confirmation Screen */
          <div className="max-w-2xl mx-auto bg-white rounded-[28px] border border-[#EAEAEA] p-8 sm:p-12 shadow-card text-center flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-[#EFFFF2] text-[#118A37] flex items-center justify-center mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-[#118A37] mb-2">
              Consultation Scheduled
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-4">
              Thank You, {formData.name || "Partner"}!
            </h2>

            <p className="text-sm text-[#5F6368] leading-relaxed mb-6">
              Your consultation request for <strong>{formData.selectedItem.replace(/-/g, " ")}</strong> has been registered. Our senior technical architect will review your project details and reach out via email ({formData.email}) and phone ({formData.phone}) to confirm your session.
            </p>

            <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#EAEAEA] text-xs text-gray-600 text-left w-full mb-8 space-y-2">
              <div className="flex justify-between">
                <span className="font-bold text-gray-500">Industry:</span>
                <span className="font-semibold text-gray-900">{formData.industry.replace(/-/g, " ")}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-gray-500">Timeline:</span>
                <span className="font-semibold text-gray-900">{formData.timeline}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-gray-500">Preferred Slot:</span>
                <span className="font-semibold text-gray-900">{formData.preferredTime}</span>
              </div>
            </div>

            <Button href="/" variant="primary" size="md">
              Return to Homepage
            </Button>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto bg-white rounded-[28px] border border-[#EAEAEA] p-6 sm:p-12 shadow-card">
            {/* Step Progress Indicator */}
            <div className="grid grid-cols-5 gap-2 mb-10 pb-6 border-b border-gray-100">
              {steps.map((s) => (
                <div key={s.num} className="flex flex-col items-center text-center">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 transition-colors",
                      currentStep === s.num
                        ? "bg-[#118A37] text-white"
                        : currentStep > s.num
                        ? "bg-[#EFFFF2] text-[#118A37]"
                        : "bg-gray-100 text-gray-400"
                    )}
                  >
                    {currentStep > s.num ? "✓" : s.num}
                  </div>
                  <span
                    className={cn(
                      "text-[10px] hidden sm:block font-medium",
                      currentStep === s.num ? "text-[#118A37] font-bold" : "text-gray-400"
                    )}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Step 1: Industry Selection */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#111111] mb-1">Step 1: Select Your Industry</h3>
                  <p className="text-xs text-[#5F6368]">Choose the vertical sector that best describes your business.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {INDUSTRIES.map((ind) => (
                    <label
                      key={ind.slug}
                      onClick={() => setFormData({ ...formData, industry: ind.slug })}
                      className={cn(
                        "p-4 rounded-2xl border flex items-center gap-3.5 cursor-pointer transition-all",
                        formData.industry === ind.slug
                          ? "bg-[#EFFFF2]/80 border-[#118A37] shadow-xs"
                          : "bg-[#FCFDFD] border-[#EAEAEA] hover:border-gray-300"
                      )}
                    >
                      <input
                        type="radio"
                        name="industry"
                        checked={formData.industry === ind.slug}
                        onChange={() => setFormData({ ...formData, industry: ind.slug })}
                        className="text-[#118A37] focus:ring-[#118A37]"
                      />
                      <div>
                        <span className="text-sm font-bold text-[#111111] block">{ind.name}</span>
                        <span className="text-[11px] text-[#5F6368] line-clamp-1">{ind.tagline}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Solution / Service Choice */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#111111] mb-1">Step 2: Choose Solution or Technical Service</h3>
                  <p className="text-xs text-[#5F6368]">Select whether you require an all-in-one Solution Package or an individual Service.</p>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, interestType: "solution", selectedItem: "startup-launch-solution" })}
                    className={cn(
                      "flex-1 p-3 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                      formData.interestType === "solution"
                        ? "bg-[#118A37] text-white border-[#118A37]"
                        : "bg-white text-gray-700 border-gray-200"
                    )}
                  >
                    Business Solution Package
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, interestType: "service", selectedItem: "managed-it-services" })}
                    className={cn(
                      "flex-1 p-3 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                      formData.interestType === "service"
                        ? "bg-[#118A37] text-white border-[#118A37]"
                        : "bg-white text-gray-700 border-gray-200"
                    )}
                  >
                    Individual Technical Service
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                  {formData.interestType === "solution"
                    ? SOLUTIONS.map((sol) => (
                        <label
                          key={sol.slug}
                          onClick={() => setFormData({ ...formData, selectedItem: sol.slug })}
                          className={cn(
                            "p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all",
                            formData.selectedItem === sol.slug
                              ? "bg-[#EFFFF2] border-[#118A37]"
                              : "bg-[#FCFDFD] border-[#EAEAEA] hover:border-gray-300"
                          )}
                        >
                          <input
                            type="radio"
                            name="selectedItem"
                            checked={formData.selectedItem === sol.slug}
                            onChange={() => setFormData({ ...formData, selectedItem: sol.slug })}
                          />
                          <div>
                            <span className="text-xs font-bold text-[#111111] block">{sol.title}</span>
                            <span className="text-[10px] text-[#5F6368] line-clamp-1">{sol.idealFor}</span>
                          </div>
                        </label>
                      ))
                    : SERVICES.map((srv) => (
                        <label
                          key={srv.slug}
                          onClick={() => setFormData({ ...formData, selectedItem: srv.slug })}
                          className={cn(
                            "p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all",
                            formData.selectedItem === srv.slug
                              ? "bg-[#EFFFF2] border-[#118A37]"
                              : "bg-[#FCFDFD] border-[#EAEAEA] hover:border-gray-300"
                          )}
                        >
                          <input
                            type="radio"
                            name="selectedItem"
                            checked={formData.selectedItem === srv.slug}
                            onChange={() => setFormData({ ...formData, selectedItem: srv.slug })}
                          />
                          <div>
                            <span className="text-xs font-bold text-[#111111] block">{srv.title}</span>
                            <span className="text-[10px] text-[#118A37] font-semibold">{srv.divisionId}</span>
                          </div>
                        </label>
                      ))}
                </div>
              </div>
            )}

            {/* Step 3: Project Scope & Timing */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#111111] mb-1">Step 3: Project Scope & Timelines</h3>
                  <p className="text-xs text-[#5F6368]">Help us understand your deployment requirements.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-2">Project Nature</label>
                    <select
                      value={formData.projectScope}
                      onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                      className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                    >
                      <option value="New project from scratch">New project / Green field implementation</option>
                      <option value="Modernizing existing systems">Modernizing / upgrading existing systems</option>
                      <option value="Ongoing Managed IT Support">Ongoing Managed IT Support & AMC</option>
                      <option value="Workplace Hardware IT Setup">Workplace / Office Hardware IT Setup</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-2">Expected Start Timeline</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {["Immediate (1-2 weeks)", "Within 1 month", "1-3 months", "Exploring Options"].map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setFormData({ ...formData, timeline: time })}
                          className={cn(
                            "p-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
                            formData.timeline === time
                              ? "bg-[#EFFFF2] border-[#118A37] text-[#118A37] font-bold"
                              : "bg-[#FCFDFD] border-[#EAEAEA] text-gray-600"
                          )}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-2">Key Challenges / Objectives</label>
                    <textarea
                      rows={3}
                      placeholder="Briefly describe what you'd like to achieve..."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl p-3 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Contact Information */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#111111] mb-1">Step 4: Contact Information</h3>
                  <p className="text-xs text-[#5F6368]">Where should we send your consultation confirmation and proposal?</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-1.5">Corporate Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. anand@organization.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111111] mb-1.5">Company Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Health Systems"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1.5">Preferred Time for Consultation Call</label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full bg-[#FCFDFD] border border-[#EAEAEA] rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#118A37]"
                  >
                    <option value="Morning (9 AM - 12 PM)">Morning (9:00 AM – 12:00 PM IST)</option>
                    <option value="Afternoon (12 PM - 3 PM)">Afternoon (12:00 PM – 3:00 PM IST)</option>
                    <option value="Evening (3 PM - 6 PM)">Evening (3:00 PM – 6:00 PM IST)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 5: Review & Submit */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#111111] mb-1">Step 5: Review & Submit</h3>
                  <p className="text-xs text-[#5F6368]">Confirm your consultation details before final submission.</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F9FAFB] border border-[#EAEAEA] space-y-3 text-xs">
                  <div className="flex justify-between py-1 border-b border-gray-200/60">
                    <span className="font-bold text-gray-500">Industry:</span>
                    <span className="font-semibold text-[#111111]">{formData.industry.replace(/-/g, " ")}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-gray-200/60">
                    <span className="font-bold text-gray-500">Selection:</span>
                    <span className="font-semibold text-[#118A37]">{formData.selectedItem.replace(/-/g, " ")}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-gray-200/60">
                    <span className="font-bold text-gray-500">Scope:</span>
                    <span className="font-semibold text-[#111111]">{formData.projectScope}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-gray-200/60">
                    <span className="font-bold text-gray-500">Contact:</span>
                    <span className="font-semibold text-[#111111]">{formData.name} ({formData.phone}, {formData.email})</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="font-bold text-gray-500">Call Slot:</span>
                    <span className="font-semibold text-[#111111]">{formData.preferredTime}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Wizard Navigation Controls */}
            <div className="flex items-center justify-between pt-8 border-t border-gray-100 mt-8">
              {currentStep > 1 ? (
                <Button onClick={handlePrev} variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
                </Button>
              ) : (
                <div />
              )}

              {currentStep < 5 ? (
                <Button onClick={handleNext} variant="primary" size="md" showArrow>
                  Next Step
                </Button>
              ) : (
                <Button onClick={handleSubmit} variant="primary" size="lg" showArrow>
                  Submit Consultation Request
                </Button>
              )}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
