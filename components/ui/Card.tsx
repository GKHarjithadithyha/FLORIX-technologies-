import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  children: React.ReactNode;
}

export function Card({ className, hoverEffect = true, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-[24px] border border-[#EAEAEA] p-6 sm:p-8 shadow-card transition-all duration-300",
        hoverEffect && "hover:shadow-card-hover hover:-translate-y-1.5 hover:border-[#118A37]/30",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
