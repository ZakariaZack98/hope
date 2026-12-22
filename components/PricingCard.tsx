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
    <article className="relative bg-[#FFFEFE]/95 backdrop-blur-sm border-2 border-[#E5B8C8] rounded-[24px] shadow-[0_16px_36px_-12px_rgba(142,18,69,0.12)] p-6 sm:p-8 flex flex-col justify-between text-left transition-all duration-300 hover:border-[#8E1245]/50">
      <div>
        {/* Top Badge Pill */}
        <div className="mb-4">
          <Pill variant="badge" size="md">
            {badgeText}
          </Pill>
        </div>

        {/* Header & Illustration Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
          <div className="flex-1 min-w-0">
            <h3 className="font-serif font-bold text-[20px] sm:text-[22px] text-[#2B1B24] leading-tight mb-2">
              {title}
            </h3>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-serif font-extrabold text-[32px] sm:text-[38px] text-[#8E1245] tracking-tight">
                {price}
              </span>
            </div>
            <p className="text-[13px] sm:text-[14px] text-[#5A4550] font-medium">
              {priceSub}
            </p>
          </div>

          {/* Illustration */}
          <div className="relative w-[130px] sm:w-[140px] aspect-square shrink-0 self-center sm:self-start bg-[#FFF5F8] rounded-2xl p-3 border border-[#F2D5E0]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="140px"
              className="object-contain p-2"
            />
          </div>
        </div>

        {/* Feature Bullet List */}
        <ul className="space-y-3 mb-8 border-t border-[#F2D5E0] pt-5">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-[13.5px] sm:text-[14.5px] text-[#3B2833]">
              <span className="shrink-0 text-base leading-none mt-0.5" aria-hidden="true">
                {feature.icon}
              </span>
              <span className="leading-snug font-medium">{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <div className="pt-2">
        <Button href={ctaHref} variant={ctaVariant} size="lg" className="w-full justify-center">
          {ctaText}
        </Button>
      </div>
    </article>
  );
}
