import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "mint" | "division" | "outline" | "featured" | "dark";
  children: React.ReactNode;
}

export function Badge({ className, variant = "mint", children, ...props }: BadgeProps) {
  const variantClasses = {
    mint: "bg-[#EFFFF2] text-[#118A37] font-semibold border border-[#118A37]/20",
    division: "bg-[#EFFFF2] text-[#118A37] text-xs font-bold px-2.5 py-0.5 rounded-[8px] tracking-wider",
    outline: "bg-white/80 text-[#5F6368] border border-[#E6E6E6] hover:border-[#118A37]/40",
    featured: "bg-[#EFFFF2] text-[#118A37] font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full border border-[#118A37]/30",
    dark: "bg-white/10 text-white/90 text-xs px-2.5 py-0.5 rounded-full border border-white/20"
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-medium rounded-full transition-colors",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
