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
      className="fees-section bg-transparent py-12 sm:py-16 lg:pt-[88px] lg:pb-6 xl:pt-24 xl:pb-8 flex flex-col justify-center"
    >
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 lg:pt-2">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 lg:mb-8">
          <StaggerItem order={0} preset="fadeUp" className="inline-block mb-2.5">
            <Pill variant="badge" size="sm" icon={<span className="text-[#D89A58] mr-1">✦</span>}>
              Accessible Education &amp; Impact
            </Pill>
          </StaggerItem>

          <StaggerItem order={1} preset="fadeUp">
            <h2 className="font-serif font-bold text-[30px] sm:text-[38px] lg:text-[42px] text-[#2B1B24] tracking-[-0.02em] leading-[1.12] mb-2.5">
              Accessible fees &amp; continuing benefits.
            </h2>
          </StaggerItem>

          <StaggerItem order={2} preset="fadeUp">
            <p className="text-[14px] sm:text-[16px] lg:text-[15px] text-[#5A4550] leading-relaxed">
              HOPE is a social-impact initiative. Cost is never a barrier—every batch reserves sponsored seats alongside standard enrolment.
            </p>
          </StaggerItem>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch mb-8 lg:mb-8">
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
                ctaHref="#enrol"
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
                ctaHref="#sponsored-seat"
                ctaVariant="outline-burgundy"
              />
            </div>
          </StaggerItem>
        </div>

        {/* Financial Assistance Banner */}
        <StaggerItem order={5} preset="fadeUp" className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFF9FB] border border-[#E5B8C8] shadow-[0_4px_16px_rgba(142,18,69,0.06)] text-[13px] sm:text-[14px] text-[#4A323D] font-medium text-center">
            <span aria-hidden="true" className="text-sm">💡</span>
            <span>Financial assistance is always available. No student is ever turned away due to financial difficulty.</span>
          </div>
        </StaggerItem>
      </div>
    </SnapSection>
  );
}
