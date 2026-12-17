import React from "react";

export type PillVariant = "badge" | "floating" | "meta" | "subtle";
export type PillSize = "sm" | "md";

export interface PillProps {
  children: React.ReactNode;
  variant?: PillVariant;
  size?: PillSize;
  icon?: React.ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<PillVariant, string> = {
  badge:
    "rounded-full bg-[#FFF7FA] border border-[#EBC7D6] text-[#3B1726] font-semibold tracking-[0.06em] uppercase shadow-[0_2px_10px_rgba(142,18,69,0.06)]",
  floating:
    "rounded-xl bg-white/95 backdrop-blur-md border border-[#EFE0E6] text-[#2B1B24] font-medium shadow-[0_10px_28px_rgba(136,19,55,0.11)]",
  meta:
    "rounded-full bg-[#FFF2F6] border border-[#F2D5E0] text-[#8E1245] font-semibold",
  subtle:
    "rounded-full bg-white/80 border border-slate-200/80 text-slate-700 font-medium",
};

const SIZE_CLASSES: Record<PillVariant, Record<PillSize, string>> = {
  badge: {
    sm: "px-3 py-1 text-[10px] sm:text-[11px] gap-1.5",
    md: "px-3.5 py-1.5 text-[11px] sm:text-xs gap-2",
  },
  floating: {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-3.5 py-2 text-xs sm:text-[13px] gap-2",
  },
  meta: {
    sm: "px-2.5 py-0.5 text-[11px] gap-1.5",
    md: "px-3 py-1 text-xs gap-1.5",
  },
  subtle: {
    sm: "px-2.5 py-0.5 text-[11px] gap-1.5",
    md: "px-3.5 py-1 text-xs gap-2",
  },
};

/**
 * Reusable Pill component for programme badges, floating image callouts, and metadata tags.
 */
export default function Pill({
  children,
  variant = "badge",
  size = "md",
  icon,
  className = "",
}: PillProps) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap transition-all duration-200 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[variant][size]} ${className}`}
    >
      {icon && <span className="shrink-0 inline-flex items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
