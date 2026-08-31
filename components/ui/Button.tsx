import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark-cta" | "lime";
  size?: "sm" | "md" | "lg";
  href?: string;
  showArrow?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, showArrow = false, children, ...props }, ref) => {
    const sizeClasses = {
      sm: "px-4 py-2 text-sm rounded-[12px] h-[40px]",
      md: "px-6 py-2.5 text-[15px] font-semibold rounded-[14px] h-[48px]",
      lg: "px-8 py-3.5 text-base font-semibold rounded-[16px] h-[54px]"
    };

    const variantClasses = {
      primary: "bg-[#118A37] text-white hover:bg-[#0D6B2B] shadow-glow-green transition-all duration-200 active:scale-[0.98]",
      secondary: "bg-white text-[#118A37] border border-[#118A37]/30 hover:bg-[#EFFFF2] transition-all duration-200 active:scale-[0.98]",
      outline: "bg-transparent text-[#111111] border border-[#E6E6E6] hover:bg-black/5 transition-all duration-200 active:scale-[0.98]",
      ghost: "bg-transparent text-[#5F6368] hover:text-[#118A37] hover:bg-[#EFFFF2]/50 transition-colors",
      "dark-cta": "bg-transparent text-white border border-white/40 hover:bg-white/10 transition-all duration-200",
      lime: "bg-[#80E39B] text-[#063816] font-bold hover:bg-[#68D987] shadow-lg transition-all duration-200 active:scale-[0.98]"
    };

    const content = (
      <>
        <span>{children}</span>
        {showArrow && <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />}
      </>
    );

    const baseClass = cn(
      "inline-flex items-center justify-center font-medium transition-all group select-none cursor-pointer",
      sizeClasses[size],
      variantClasses[variant],
      className
    );

    if (href) {
      return (
        <Link href={href} className={baseClass}>
          {content}
        </Link>
      );
    }

    return (
      <button ref={ref} className={baseClass} {...props}>
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
