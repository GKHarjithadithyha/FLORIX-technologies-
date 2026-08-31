"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FlorixLogoIcon } from "@/graphics/IsometricGraphics";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Clock,
  ArrowRight,
  Target,
  TrendingUp,
  Headphones,
  Linkedin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  CheckCircle2
} from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-[#0A110D] text-white pt-16 sm:pt-20 pb-12 border-t border-[#1C2E24]">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Column 1: Brand & Core Pillars (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="flex items-center gap-3 group mb-6">
                <img
                  src="/logo/florix-icon.png"
                  alt="Florix Technologies Logo"
                  className="w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <div className="flex flex-col">
                  <span className="text-2xl font-black tracking-tight text-white leading-none">
                    FLORIX
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.25em] text-[#80E39B] leading-tight">
                    TECHNOLOGIES
                  </span>
                </div>
              </Link>

              <p className="text-sm text-gray-400 leading-relaxed mb-8 max-w-sm">
                Florix Technologies delivers smart, scalable and secure technology solutions that help businesses simplify operations, accelerate growth and stay ahead in a digital-first world.
              </p>
            </div>

            {/* 3 Core Value Props */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#118A37]/20 border border-[#118A37]/40 flex items-center justify-center shrink-0 text-[#80E39B]">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Business-Focused</h4>
                  <p className="text-xs text-gray-400">Solutions aligned with your business goals.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#118A37]/20 border border-[#118A37]/40 flex items-center justify-center shrink-0 text-[#80E39B]">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Scalable Technology</h4>
                  <p className="text-xs text-gray-400">Built to grow with your business needs.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#118A37]/20 border border-[#118A37]/40 flex items-center justify-center shrink-0 text-[#80E39B]">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Long-Term Support</h4>
                  <p className="text-xs text-gray-400">Reliable support that ensures continuity and peace of mind.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links (5 cols) */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-2 gap-8">
            {/* Sub-column 1 */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#80E39B] mb-4 pb-1 border-b border-[#80E39B]/30 inline-block">
                  Company
                </h3>
                <ul className="space-y-2.5 text-sm text-gray-400">
                  <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                  <li><Link href="/expertise" className="hover:text-white transition-colors">Our Expertise</Link></li>
                  <li><Link href="/#why-florix" className="hover:text-white transition-colors">Why Florix</Link></li>
                  <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#80E39B] mb-4 pb-1 border-b border-[#80E39B]/30 inline-block">
                  Industries
                </h3>
                <ul className="space-y-2.5 text-sm text-gray-400">
                  <li><Link href="/industries/healthcare" className="hover:text-white transition-colors">Healthcare</Link></li>
                  <li><Link href="/industries/education" className="hover:text-white transition-colors">Education</Link></li>
                  <li><Link href="/industries/manufacturing-industrial" className="hover:text-white transition-colors">Manufacturing</Link></li>
                  <li><Link href="/industries/retail-ecommerce" className="hover:text-white transition-colors">Retail</Link></li>
                  <li><Link href="/industries/hospitality-tourism" className="hover:text-white transition-colors">Hospitality</Link></li>
                  <li><Link href="/industries/professional-services" className="hover:text-white transition-colors">Professional Services</Link></li>
                </ul>
              </div>
            </div>

            {/* Sub-column 2 */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#80E39B] mb-4 pb-1 border-b border-[#80E39B]/30 inline-block">
                  Services
                </h3>
                <ul className="space-y-2.5 text-sm text-gray-400">
                  <li><Link href="/services/managed-it-services" className="hover:text-white transition-colors">Managed IT & Cloud</Link></li>
                  <li><Link href="/services/custom-software-development" className="hover:text-white transition-colors">Digital & Software</Link></li>
                  <li><Link href="/services/office-it-setup" className="hover:text-white transition-colors">Hardware & Infrastructure</Link></li>
                  <li><Link href="/services/professional-it-training" className="hover:text-white transition-colors">Professional IT Programs</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#80E39B] mb-4 pb-1 border-b border-[#80E39B]/30 inline-block">
                  Solutions
                </h3>
                <ul className="space-y-2.5 text-sm text-gray-400">
                  <li><Link href="/solutions/startup-launch-solution" className="hover:text-white transition-colors">Startup Solutions</Link></li>
                  <li><Link href="/solutions/smart-office-solution" className="hover:text-white transition-colors">Smart Office</Link></li>
                  <li><Link href="/solutions/business-growth-solution" className="hover:text-white transition-colors">Business Growth</Link></li>
                  <li><Link href="/solutions/digital-transformation-solution" className="hover:text-white transition-colors">Digital Transformation</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#80E39B] mb-4 pb-1 border-b border-[#80E39B]/30 inline-block">
                  Resources
                </h3>
                <ul className="space-y-2.5 text-sm text-gray-400">
                  <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                  <li><Link href="/resources#catalogue" className="hover:text-white transition-colors">Catalogue</Link></li>
                  <li><Link href="/resources#faqs" className="hover:text-white transition-colors">FAQs</Link></li>
                  <li><Link href="/florix-connect" className="hover:text-white transition-colors">Florix Connect</Link></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Column 3: Contact Info, Hours, Socials, Newsletter (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#80E39B] mb-4 pb-1 border-b border-[#80E39B]/30 inline-block">
                Get In Touch
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#80E39B] shrink-0" />
                  <a href="tel:+918797434038" className="hover:text-white transition-colors">+91 87 97 43 40 38</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#80E39B] shrink-0" />
                  <a href="mailto:info@florix.in" className="hover:text-white transition-colors">info@florix.in</a>
                </li>
                <li className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-[#80E39B] shrink-0" />
                  <a href="https://www.florix.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">www.florix.in</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#80E39B] shrink-0 mt-1" />
                  <span className="text-xs text-gray-400 leading-relaxed">
                    Florix Technologies<br />
                    1st Floor, 53/200, UDAYA Buildings, Vytilla, Kochi, Ernakulam, Kerala 682019, India
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#80E39B] mb-2 pb-1 border-b border-[#80E39B]/30 inline-block">
                Business Hours
              </h3>
              <div className="flex items-start gap-3 text-xs text-gray-400">
                <Clock className="w-4 h-4 text-[#80E39B] shrink-0 mt-0.5" />
                <div>
                  <p>Monday – Friday : 9:00 AM – 6:00 PM</p>
                  <p>Saturday – Sunday : Closed</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#80E39B] mb-3 pb-1 border-b border-[#80E39B]/30 inline-block">
                Follow Us
              </h3>
              <div className="flex items-center gap-3">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#118A37] flex items-center justify-center transition-colors text-white" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#118A37] flex items-center justify-center transition-colors text-white" aria-label="Facebook">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#118A37] flex items-center justify-center transition-colors text-white" aria-label="Twitter">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#118A37] flex items-center justify-center transition-colors text-white" aria-label="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#118A37] flex items-center justify-center transition-colors text-white" aria-label="YouTube">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#80E39B] mb-2 pb-1 border-b border-[#80E39B]/30 inline-block">
                Newsletter
              </h3>
              <p className="text-xs text-gray-400 mb-3">
                Stay updated with insights, technology trends and Florix innovations.
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-sm text-[#80E39B] bg-[#118A37]/20 p-2.5 rounded-xl border border-[#118A37]/40">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Thank you for subscribing!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="relative flex items-center">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-full px-4 py-2.5 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#118A37] pr-12"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 w-8 h-8 rounded-full bg-[#118A37] hover:bg-[#0D6B2B] flex items-center justify-center text-white transition-colors cursor-pointer"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Copyright and Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 Florix Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-gray-400 transition-colors">Privacy Policy</Link>
            <span className="text-gray-700">|</span>
            <Link href="/terms-and-conditions" className="hover:text-gray-400 transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
