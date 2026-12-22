# Fees & Seats Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the "Accessible fees & continuing benefits" (Fees & Seats) section with pixel perfection, featuring reusable `PricingCard` components, existing UI buttons and pills, and smooth staggered entrance choreography.

**Architecture:** Create a reusable `PricingCard` component supporting both Standard Enrolment and Sponsored Seats variants, powered by illustrations in `public/pricing_section/`, and assemble them inside a new `FeesAndSeats` section component integrated with `SnapSection` and `StaggerItem`.

**Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Motion (`motion/react`).

**Spec:** `public/fees_seats.jpeg` reference design.

## Global Constraints

- Stack: Next.js (App Router, TypeScript), Tailwind CSS, Motion (`motion/react`).
- Styling: Use Tailwind utility classes only. Maintain design system color palette (`#8E1245`, `#FFFEFE`, `#E5B8C8`, `#FCF1F5`, etc.).
- Accessibility: Semantic HTML (`<section>`, `<article>`, `<h2>`), proper image alt text, and accessible interactive buttons.
- Reusability: Cards must be extracted into a separate reusable component (`PricingCard.tsx`), leveraging existing `Button` and `Pill` components.

## Review Focus

1. **Mobile responsiveness:** Cards stack correctly on mobile (`grid-cols-1`) and transition to 2 columns on desktop (`lg:grid-cols-2`).
2. **Image assets:** Correctly references `pricing1.avif` and `pricing2.avif` from `public/pricing_section/` with `next/image`.
3. **Typography & Pricing:** Exact text copy, price highlights ("BDT 1,000" and "FREE"), bullet items with matching emojis/icons.
4. **Button & CTA navigation:** Proper integration with reusable `Button` component supporting href/links.
5. **Animation choreography:** Smooth entrance animations using `StaggerItem` and `SnapSection`.

---

### Task 1: PricingCard Component

**Files:**
- Create: `components/PricingCard.tsx`
- Test/Verify: `components/PricingCard.tsx` integration check

**Interfaces:**
- Consumes: `Button` (`components/ui/Button.tsx`), `Pill` (`components/ui/Pill.tsx`), `next/image`.
- Produces: `PricingCard` component accepting props for variant, badge text, title, price, subtitle, feature list (with emojis/icons), image src, image alt, and CTA button configuration.

- [ ] **Step 1: Create `components/PricingCard.tsx` with full TypeScript props and styling matching `public/fees_seats.jpeg`**

```tsx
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
```

- [ ] **Step 2: Commit Task 1**

```bash
git add components/PricingCard.tsx
git commit -m "add reusable PricingCard component"
```

---

### Task 2: FeesAndSeats Section Component

**Files:**
- Create: `components/FeesAndSeats.tsx`
- Test/Verify: `components/FeesAndSeats.tsx` integration check

**Interfaces:**
- Consumes: `PricingCard` (`components/PricingCard.tsx`), `SnapSection`, `StaggerItem`, `Pill`.
- Produces: `FeesAndSeats` section component ready for landing page integration.

- [ ] **Step 1: Create `components/FeesAndSeats.tsx` integrating both pricing cards, impact header, and financial assistance banner**

```tsx
"use client";

import React from "react";
import SnapSection from "./SnapSection";
import StaggerItem from "./StaggerItem";
import PricingCard, { PricingFeature } from "./PricingCard";
import Pill from "./ui/Pill";

const STANDARD_FEATURES: PricingFeature[] = [
  { icon: "🩺", text: "6 live online sessions with female doctors" },
  { icon: "🩹", text: "4 hands-on practical training sessions & kits" },
  { icon: "🏥", text: "4+ supervised AFF medical camp shifts" },
  { icon: "📜", text: "QR-verified Ambassador Certificate" },
];

const SPONSORED_FEATURES: PricingFeature[] = [
  { icon: "💎", text: "100% covered fee & kits for eligible students" },
  { icon: "🩺", text: "Free consultations with participating AFF doctors" },
  { icon: "🎓", text: "Priority access to AFF workshops & Annual Summit" },
  { icon: "🌟", text: "Peer mentorship & future school club leadership" },
];

export default function FeesAndSeats() {
  return (
    <SnapSection
      id="fees-and-seats"
      className="fees-section bg-transparent py-16 sm:py-20 lg:py-24 flex flex-col justify-center"
    >
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <StaggerItem order={0} preset="fadeUp" className="inline-block mb-4">
            <Pill variant="badge" size="md" icon={<span className="text-[#D89A58] mr-1">✦</span>}>
              Accessible Education &amp; Impact
            </Pill>
          </StaggerItem>

          <StaggerItem order={1} preset="fadeUp">
            <h2 className="font-serif font-bold text-[32px] sm:text-[42px] lg:text-[48px] text-[#2B1B24] tracking-[-0.02em] leading-[1.15] mb-4">
              Accessible fees &amp; continuing benefits.
            </h2>
          </StaggerItem>

          <StaggerItem order={2} preset="fadeUp">
            <p className="text-[15px] sm:text-[17px] text-[#5A4550] leading-relaxed">
              HOPE is a social-impact initiative. Cost is never a barrier—every batch reserves sponsored seats alongside standard enrolment.
            </p>
          </StaggerItem>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch mb-12">
          <StaggerItem order={3} preset="fadeLeft" className="flex">
            <div className="w-full">
              <PricingCard
                badgeText="STANDARD ENROLMENT"
                title="Complete 12-Week Programme"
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
                priceSub="1–2 sponsored seats per batch of 10"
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
          <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#FFF9FB] border border-[#E5B8C8] shadow-[0_4px_16px_rgba(142,18,69,0.06)] text-[13.5px] sm:text-[14.5px] text-[#4A323D] font-medium text-center">
            <span aria-hidden="true" className="text-base">💡</span>
            <span>Financial assistance is always available. No student is ever turned away due to financial difficulty.</span>
          </div>
        </StaggerItem>
      </div>
    </SnapSection>
  );
}
```

- [ ] **Step 2: Commit Task 2**

```bash
git add components/FeesAndSeats.tsx
git commit -m "add FeesAndSeats section component"
```

---

### Task 3: Homepage Integration

**Files:**
- Modify: `app/page.tsx`
- Test/Verify: Build check (`npm run build`)

**Interfaces:**
- Consumes: `FeesAndSeats` (`components/FeesAndSeats.tsx`).
- Produces: Integrated Fees & Seats section on the main landing page.

- [ ] **Step 1: Import and add `<FeesAndSeats />` to `app/page.tsx`**

Read `app/page.tsx` first using `Read` to ensure correct placement, then edit to include `FeesAndSeats`.

- [ ] **Step 2: Run build verification**

Run: `npm run build`
Expected: SUCCESS with zero compile/type errors.

- [ ] **Step 3: Commit Task 3**

```bash
git add app/page.tsx
git commit -m "integrate FeesAndSeats section into homepage"
```
