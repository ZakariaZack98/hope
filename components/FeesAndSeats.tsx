"use client";

import React from "react";
import SnapSection from "./SnapSection";
import StaggerItem from "./StaggerItem";
import PricingCard, { PricingFeature } from "./PricingCard";
import Pill from "./ui/Pill";

const STANDARD_FEATURES: PricingFeature[] = [
  { icon: "🩺", text: "12 online doctor-led theory classes (45 min)" },
  { icon: "🩹", text: "4 offline practical trainings (groups of 5)" },
  { icon: "🏥", text: "At least 1 compulsory AFF free medical camp" },
  { icon: "📜", text: "Health Ambassador Certificate" },
];

const SPONSORED_FEATURES: PricingFeature[] = [
  { icon: "💎", text: "100% covered fee & kits for eligible students" },
  { icon: "🩺", text: "Free gynaecologist consultation (lifetime for Ambassadors)" },
  { icon: "🎓", text: "Priority access to AFF workshops & Annual Summit" },
  { icon: "🌟", text: "Peer mentorship & future school club leadership" },
];

export default function FeesAndSeats() {
  return (
    <SnapSection
      id="fees-and-seats"
      className="fees-section bg-transparent min-h-[100svh] pt-[62px] pb-3 sm:py-16 md:pt-[70px] md:pb-4 lg:min-h-0 lg:pt-[88px] lg:pb-6 xl:pt-24 xl:pb-8 flex flex-col justify-center overflow-x-clip"
    >
      <div className="relative max-w-[1200px] mx-auto px-3.5 sm:px-6 lg:px-8 w-full pt-0 lg:pt-2">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-3 sm:mb-8 md:mb-5 lg:mb-8">
          <StaggerItem order={0} preset="fadeUp" className="inline-block mb-2.5">
            <Pill variant="badge" size="sm" icon={<span className="text-[#D89A58] mr-1">✦</span>}>
              Accessible Education &amp; Impact
            </Pill>
          </StaggerItem>

          <StaggerItem order={1} preset="fadeUp">
            <h2 className="font-serif font-bold text-[26px] sm:text-[36px] md:text-[36px] lg:text-[42px] text-[#2B1B24] tracking-[-0.02em] leading-[1.1] lg:leading-[1.12] mb-1 sm:mb-2.5 md:mb-1.5 lg:mb-2.5">
              Accessible fees &amp; <br className="sm:hidden" />
              continuing benefits.
            </h2>
          </StaggerItem>

          <StaggerItem order={2} preset="fadeUp">
            <p className="text-[11.5px] sm:text-[15px] md:text-[14px] lg:text-[15px] text-[#5A4550] leading-[1.35] sm:leading-relaxed md:leading-[1.4] lg:leading-relaxed md:max-w-[560px] md:mx-auto lg:max-w-none">
              HOPE is a social-impact initiative. Cost is never a barrier—every batch reserves sponsored seats alongside standard enrolment.
            </p>
          </StaggerItem>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6 md:gap-4 lg:gap-8 items-stretch mb-2.5 sm:mb-8 md:mb-5 lg:mb-8 md:max-w-[660px] md:mx-auto lg:max-w-none lg:mx-0">
          <StaggerItem order={3} preset="fadeLeft" className="flex">
            <div className="w-full">
              <PricingCard
                badgeText="STANDARD ENROLMENT"
                title="Complete 16-Week Programme"
                price="BDT 1,000"
                priceSub="One-time program fee · All-inclusive"
                features={STANDARD_FEATURES}
                imageSrc="/pricing_section/pricing1.avif"
                imageAlt="Standard enrolment programme illustration"
                ctaText="Enrol Your Daughter →"
                ctaHref="/enroll"
                ctaVariant="primary"
              />
            </div>
          </StaggerItem>

          <StaggerItem order={4} preset="fadeRight" className="flex">
            <div className="w-full">
              <PricingCard
                badgeText="SPONSORED & LIFETIME BENEFITS"
                title="Sponsored Seats & Ambassador Network"
                price="FREE"
                priceSub="Sponsored seats per batch of 15"
                features={SPONSORED_FEATURES}
                imageSrc="/pricing_section/pricing2.avif"
                imageAlt="Sponsored seats ambassador network illustration"
                ctaText="Apply for Sponsored Seat →"
                ctaHref="/enroll?sponsored=true"
                ctaVariant="outline-burgundy"
              />
            </div>
          </StaggerItem>
        </div>

        {/* Financial Assistance Banner */}
        <StaggerItem order={5} preset="fadeUp" className="flex justify-center">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2.5 md:py-2 lg:py-2.5 rounded-2xl sm:rounded-full md:rounded-xl lg:rounded-full bg-[#FFF9FB] border border-[#E5B8C8] shadow-[0_4px_16px_rgba(142,18,69,0.06)] text-[10.5px] sm:text-[13px] md:text-[12.5px] lg:text-[14px] leading-[1.3] text-[#4A323D] font-medium text-center">
            <span aria-hidden="true" className="text-sm">💡</span>
            <span>Financial assistance is always available. No student is ever turned away due to financial difficulty.</span>
          </div>
        </StaggerItem>
      </div>
    </SnapSection>
  );
}