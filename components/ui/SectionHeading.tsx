import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlightedText?: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
  isDark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  highlightedText,
  description,
  align = "center",
  className,
  isDark = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col mb-12 sm:mb-16",
        align === "center" ? "items-center text-center mx-auto" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#118A37]" />
          <span
            className={cn(
              "text-xs sm:text-sm font-bold uppercase tracking-[0.2em]",
              isDark ? "text-[#80E39B]" : "text-[#118A37]"
            )}
          >
            {eyebrow}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#118A37]" />
        </div>
      )}

      <h2
        className={cn(
          "text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] max-w-3xl",
          isDark ? "text-white" : "text-[#111111]"
        )}
      >
        {title}{" "}
        {highlightedText && (
          <span className={isDark ? "text-[#80E39B]" : "text-[#118A37]"}>
            {highlightedText}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed max-w-2xl",
            isDark ? "text-white/80" : "text-[#5F6368]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
