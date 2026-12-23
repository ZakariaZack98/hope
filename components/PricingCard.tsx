import React from "react";
import Image from "next/image";
import Button from "./ui/Button";
import Pill from "./ui/Pill";

export interface PricingFeature {
  icon: string;
  text: string;
}

export interface PricingCardProps {
  variant?: "standard" | "sponsored";
  badgeText: string;
  title: string;
  price: string;
  priceSub: string;
  features: PricingFeature[];
  imageSrc: string;
  imageAlt: string;
  ctaText: string;
  ctaHref: string;
  ctaVariant?: "primary" | "outline" | "outline-burgundy";
}

export default function PricingCard({
  badgeText,
  title,
  price,
  priceSub,
  features,
  imageSrc,
  imageAlt,
  ctaText,
  ctaHref,
  ctaVariant = "primary",
}: PricingCardProps) {
  return (
    <article className="relative h-full bg-[#FFFEFE]/95 backdrop-blur-sm border-2 border-[#E5B8C8] rounded-[18px] sm:rounded-[22px] shadow-[0_12px_28px_-10px_rgba(142,18,69,0.1)] p-3.5 sm:p-5 md:px-5 md:py-4 lg:p-5 flex flex-col justify-between text-left transition-colors duration-300 hover:border-[#8E1245]/55">
      <div>
        {/* Top Badge Pill */}
        <div className="mb-1.5 sm:mb-2.5 md:mb-1.5 lg:mb-2.5">
          <Pill variant="badge" size="sm">
            {badgeText}
          </Pill>
        </div>

        {/* Header & Illustration Row */}
        <div className="flex flex-row items-center lg:items-start justify-between gap-2.5 mb-2 sm:mb-3 md:mb-2.5 lg:mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-serif font-bold text-[15.5px] sm:text-[19px] md:text-[18px] lg:text-[17px] text-[#2B1B24] leading-tight mb-0.5 sm:mb-1">
              {title}
            </h3>
            <div className="flex items-baseline gap-2 mb-0.5">
              <span className="font-serif font-extrabold tabular-nums text-[24px] sm:text-[32px] md:text-[30px] lg:text-[28px] leading-none text-[#8E1245] tracking-tight">
                {price}
              </span>
            </div>
            <p className="text-[11px] sm:text-[13px] text-[#5A4550] font-medium leading-tight">
              {priceSub}
            </p>
          </div>

          {/* Illustration */}
          <div className="relative w-[80px] sm:w-[110px] md:w-[104px] lg:w-[95px] aspect-square shrink-0 self-center lg:self-start bg-[#FFF5F8] rounded-xl sm:rounded-2xl p-1 sm:p-2 md:p-1.5 lg:p-2 border border-[#F2D5E0]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="100px"
              className="object-contain p-1"
            />
          </div>
        </div>

        {/* Feature Bullet List */}
        <ul className="space-y-1 sm:space-y-2 md:space-y-1 lg:space-y-2 mb-2.5 sm:mb-4 md:mb-2.5 lg:mb-3.5 border-t border-[#F2D5E0] pt-2 sm:pt-3 md:pt-2.5 lg:pt-3">
          {features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-1.5 sm:gap-2 text-[11px] sm:text-[13.5px] md:text-[13px] lg:text-[12.5px] text-[#3B2833]">
              <span className="shrink-0 text-xs leading-none mt-0.5" aria-hidden="true">
                {feature.icon}
              </span>
              <span className="leading-snug font-medium">{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <div className="pt-1">
        <Button
          href={ctaHref}
          variant={ctaVariant}
          size="sm"
          className={`w-full justify-center min-h-[40px] sm:min-h-[44px] lg:min-h-0 text-[13.5px] md:text-[14px] lg:text-[13px] ${
            ctaVariant === "outline-burgundy"
              ? "bg-[#FCEEF3] hover:bg-[#F8DFE8] border-[#E5B8C8] text-[#6E1538]"
              : ""
          }`}
        >
          {ctaText}
        </Button>
      </div>
    </article>
  );
}
