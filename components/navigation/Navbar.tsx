"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV } from "@/data/navigationData";
import { Button } from "@/ui/Button";
import { FlorixLogoIcon } from "@/graphics/IsometricGraphics";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-[#E6E6E6]/80 py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Florix Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src="/logo/florix-icon.png"
            alt="Florix Technologies Logo"
            className="w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-[#111111] leading-none">
              FLORIX
            </span>
            <span className="text-[10px] font-bold tracking-[0.25em] text-[#5F6368] leading-tight">
              TECHNOLOGIES
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {MAIN_NAV.map((item) => {
            const hasChildren = item.children && item.children.length > 0;
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

            if (!hasChildren) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3.5 py-2 text-sm font-medium rounded-lg transition-colors relative",
                    isActive
                      ? "text-[#118A37] font-semibold"
                      : "text-[#111111] hover:text-[#118A37] hover:bg-[#EFFFF2]/50"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#118A37] rounded-full" />
                  )}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className={cn(
                    "flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors",
                    activeDropdown === item.label || isActive
                      ? "text-[#118A37] font-semibold"
                      : "text-[#111111] hover:text-[#118A37] hover:bg-[#EFFFF2]/50"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-200",
                      activeDropdown === item.label && "rotate-180 text-[#118A37]"
                    )}
                  />
                </button>

                {/* Dropdown Menu */}
                {activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-[#EAEAEA] p-3 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="flex flex-col gap-1">
                      {item.children?.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex flex-col p-2.5 rounded-xl hover:bg-[#EFFFF2]/60 transition-colors group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-[#111111] group-hover:text-[#118A37]">
                              {child.title}
                            </span>
                            {child.division && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#EFFFF2] text-[#118A37]">
                                {child.division}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-[#5F6368] mt-0.5 line-clamp-1">
                            {child.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden lg:flex items-center">
          <Button href="/consultation" variant="primary" size="md" showArrow>
            Get Free Consultation
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-[#111111] hover:bg-[#EFFFF2] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Slideout Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E6E6E6] shadow-2xl px-4 pt-2 pb-6 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-2">
            {MAIN_NAV.map((item) => (
              <div key={item.label} className="border-b border-gray-100 py-2">
                {item.children ? (
                  <div>
                    <div className="text-sm font-bold text-[#111111] mb-2 px-2">
                      {item.label}
                    </div>
                    <div className="flex flex-col pl-3 gap-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="py-1.5 px-2 text-sm text-[#5F6368] hover:text-[#118A37] flex items-center justify-between"
                        >
                          <span>{child.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="block px-2 py-1 text-sm font-semibold text-[#111111] hover:text-[#118A37]"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Button href="/consultation" variant="primary" size="md" className="w-full">
                Get Free Consultation
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
