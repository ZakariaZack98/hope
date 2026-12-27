"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { SectionActiveContext, useSectionActive } from "./SnapSection";
import { useStage } from "./SectionStage";
import StaggerItem from "./StaggerItem";

function HeartHandsEmblem() {
  return (
    <svg
      className="w-10 h-10 md:w-12 md:h-12 xl:w-14 xl:h-14 mx-auto mb-1 md:mb-2 text-[#8E204E] shrink-0"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      {/* Heart */}
      <path
        d="M32 39.5S17 30.2 17 20.4a8.6 8.6 0 0 1 15-5.7 8.6 8.6 0 0 1 15 5.7c0 9.8-15 19.1-15 19.1Z"
        fill="#D64873"
        stroke="#6E1538"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Medical Cross */}
      <path
        d="M32 19.5v9.5M27.25 24.25h9.5"
        stroke="#FFF8FA"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Left Hand */}
      <path
        d="M11 33.5v9.5c0 4.8 3.6 9.1 9.5 11.4l5.8 2.2c1.8.7 3.7-.6 3.7-2.6v-4.2c0-2.7-1.4-5.1-3.6-6.5l-5.7-3.5"
        fill="#F6DCE5"
        stroke="#6E1538"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right Hand */}
      <path
        d="M53 33.5v9.5c0 4.8-3.6 9.1-9.5 11.4l-5.8 2.2c-1.8.7-3.7-.6-3.7-2.6v-4.2c0-2.7 1.4-5.1 3.6-6.5l5.7-3.5"
        fill="#F6DCE5"
        stroke="#6E1538"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FourPointSparkle({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={`${className} text-[#CFA263] shrink-0`}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1.5L14.5 9.5L22.5 12L14.5 14.5L12 22.5L9.5 14.5L1.5 12L9.5 9.5L12 1.5Z" />
    </svg>
  );
}

function FivePointStar({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={`${className} text-[#CFA263] shrink-0`}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.4l1.2-6.5-4.8-4.6 6.6-.9L12 2.4Z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </svg>
  );
}

interface PillarData {
  id: string;
  side: "left" | "right";
  ribbonLabel: string;
  statValue: string;
  statSub: string;
  title: string;
  description: string;
  pillText: string;
  pillEmoji: string;
  imageSrc: string;
  imageAlt: string;
  enterOrder: number;
  exitOrder: number;
}

const LEFT_PILLARS: PillarData[] = [
  {
    id: "consent",
    side: "left",
    ribbonLabel: "01 / PARENTAL CONSENT",
    statValue: "100%",
    statSub: "REQUIRED",
    title: "Written Consent & Safe Travel",
    description:
      "Written parent or guardian consent and the girl's own agreement before enrolment, plus pre-arranged safe travel.",
    pillText: "Mandatory Sign-off",
    pillEmoji: "🔒",
    imageSrc: "/safeguarding_section/Written_consent_738x599.avif",
    imageAlt: "Parent and student signing written consent form",
    enterOrder: 2,
    exitOrder: 2,
  },
  {
    id: "supervision",
    side: "left",
    ribbonLabel: "03 / SUPERVISION",
    statValue: "1:5",
    statSub: "RATIO",
    title: "Trained Doctors & 1:5 Ratio",
    description:
      "Supervised in groups of 5 by trained doctors, with a named female focal person for concerns. Helplines: 999, 109, 1098.",
    pillText: "Female Focal Person",
    pillEmoji: "👩🏻‍⚕️",
    imageSrc: "/safeguarding_section/Female_staffs_678x548.avif",
    imageAlt: "Qualified female doctors supervising students",
    enterOrder: 3,
    exitOrder: 1,
  },
];

const RIGHT_PILLARS: PillarData[] = [
  {
    id: "privacy",
    side: "right",
    ribbonLabel: "02 / DIGITAL PRIVACY",
    statValue: "0%",
    statSub: "RECORDED",
    title: "Unrecorded, Private Classes",
    description:
      "Online classes are never recorded without consent, with zero private one-to-one online contact between adults and participants.",
    pillText: "Gated & Monitored",
    pillEmoji: "🛡️",
    imageSrc: "/safeguarding_section/Unrecorded_738x605.avif",
    imageAlt: "Student joining a private unrecorded online class",
    enterOrder: 2,
    exitOrder: 2,
  },
  {
    id: "transparency",
    side: "right",
    ribbonLabel: "04 / TRANSPARENCY",
    statValue: "FULL",
    statSub: "PREVIEW",
    title: "Parent Preview & Orientation",
    description:
      "Full advance preview of all materials and orientation, with complete freedom to opt out of any topic.",
    pillText: "Parents Always Informed",
    pillEmoji: "📖",
    imageSrc: "/safeguarding_section/Parent_review_668x541.avif",
    imageAlt: "Parents reviewing programme curriculum materials",
    enterOrder: 3,
    exitOrder: 1,
  },
];

const ANIMATION_CONFIGS: Record<string, { x: number; y: number; delay: number }> = {
  consent: { x: 300, y: 140, delay: 0 },
  privacy: { x: -300, y: 140, delay: 0.32 },
  supervision: { x: 300, y: -140, delay: 0.64 },
  transparency: { x: -300, y: -140, delay: 0.96 },
};

const ORDER_CLASSES: Record<string, string> = {
  consent: "order-2 lg:order-none",
  privacy: "order-3 lg:order-none",
  supervision: "order-4 lg:order-none",
  transparency: "order-5 lg:order-none",
};

function SafeguardingCard({ pillar }: { pillar: PillarData }) {
  const isLeft = pillar.side === "left";
  const stage = useStage();
  const isActive = useSectionActive();
  const prefersReducedMotion = useReducedMotion();

  const config = ANIMATION_CONFIGS[pillar.id] || { x: 0, y: 0, delay: 0 };
  const isEntering = isActive && stage?.phase === "enter";
  const isExiting = isActive && stage?.phase === "exit";

  const shouldAnimate = stage?.isStage && !prefersReducedMotion;

  const content = (
    <div className={`relative w-full h-full ${ORDER_CLASSES[pillar.id] ?? ""}`}>
      {/* Top corner ribbon tab */}
      <div
        className={`absolute -top-2.5 md:-top-3 z-20 inline-flex items-center px-2.5 py-0.5 md:px-3.5 md:py-1 rounded-full bg-[#C85A7F] text-white text-[8.5px] md:text-[10px] xl:text-[10.5px] font-bold tracking-[0.06em] uppercase shadow-[0_4px_12px_rgba(147,18,72,0.22)] ${
          isLeft ? "left-3 md:left-4 lg:left-5" : "left-3 md:left-4 lg:left-auto lg:right-5"
        }`}
      >
        {pillar.ribbonLabel}
      </div>

      {/* Circular stat badge straddling top edge */}
      <div
        className={`safeguarding-stat absolute -top-4 md:-top-5 xl:-top-6 z-20 w-[46px] h-[46px] md:w-[54px] md:h-[54px] lg:w-[56px] lg:h-[56px] xl:w-[66px] xl:h-[66px] rounded-full bg-[#FCF1F5] border-2 border-[#C85A7F] shadow-[0_6px_16px_rgba(147,18,72,0.12)] flex flex-col items-center justify-center text-center leading-none shrink-0 ${
          isLeft
            ? "right-3 md:right-4 lg:right-[10%]"
            : "right-3 md:right-4 lg:right-auto lg:left-[10%]"
        }`}
      >
        <span className="text-[11px] md:text-[13px] xl:text-[15px] font-extrabold text-[#5D1333] tracking-tight">
          {pillar.statValue}
        </span>
        <span className="text-[6px] md:text-[7px] xl:text-[8px] font-bold text-[#8A355A] tracking-[0.05em] uppercase mt-0.5">
          {pillar.statSub}
        </span>
      </div>

      {/* Asymmetric D-shaped card (standard rounded card on mobile, mirrored dome on lg+) */}
      <article
        className={`safeguarding-card relative h-full lg:h-auto bg-[#FFFEFE]/95 backdrop-blur-sm border-2 border-[#E5B8C8] shadow-[0_14px_34px_-12px_rgba(147,18,72,0.14)] px-3.5 pt-[38px] pb-2.5 md:px-4 md:pt-[64px] md:pb-4 lg:px-5 lg:pt-7 lg:pb-5 xl:px-6 xl:pt-8 xl:pb-5 flex flex-row items-center gap-2.5 md:gap-3 lg:gap-3 xl:gap-4 transition-colors duration-300 hover:border-[#C85A7F] ${
          isLeft
            ? "rounded-[16px] md:rounded-[20px] lg:rounded-l-[22px] lg:rounded-r-[160px]"
            : "rounded-[16px] md:rounded-[20px] lg:rounded-r-[22px] lg:rounded-l-[160px] md:flex-row-reverse lg:flex-row-reverse"
        }`}
      >
        {/* Text column */}
        <div
          className={`flex-1 min-w-0 flex flex-col text-left ${
            isLeft ? "lg:pr-1" : "lg:pl-1"
          }`}
        >
          <h3 className="safeguarding-card-title font-serif font-bold text-[14.5px] md:text-[17px] lg:text-[17px] xl:text-[20px] text-[#5D1333] leading-[1.15] pb-1 md:pb-1.5 mb-0 lg:pb-2 lg:mb-2 border-b border-[#F1D8E2] absolute top-[16px] left-3.5 right-3.5 pr-12 md:top-7 md:left-4 md:right-4 md:pr-0 lg:static">
            {pillar.title}
          </h3>

          <p className="safeguarding-card-desc text-[10.5px] md:text-[11.5px] lg:text-[12px] xl:text-[13px] text-[#352A31] leading-[1.32] md:leading-[1.38] lg:leading-[1.48] mb-1.5 md:mb-2.5 lg:mb-3">
            {pillar.description}
          </p>

          <span className="safeguarding-card-pill self-start inline-flex items-center gap-1 md:gap-1.5 whitespace-nowrap rounded-full bg-[#F8E9EF] border border-[#ECCBD8] text-[#5C1F38] px-2 py-0.5 md:px-2.5 md:py-0.5 lg:px-3 lg:py-1 text-[9.5px] md:text-[10.5px] lg:text-[11px] xl:text-[11.5px] font-semibold">
            <span aria-hidden="true">{pillar.pillEmoji}</span>
            <span>{pillar.pillText}</span>
          </span>
        </div>

        {/* Illustration column */}
        <div
          className={`safeguarding-card-illu relative w-[78px] md:w-[104px] lg:w-[126px] xl:w-[154px] aspect-[5/4] shrink-0 overflow-hidden rounded-xl md:rounded-2xl ${
            isLeft ? "lg:mr-1" : "lg:ml-1"
          }`}
        >
          <Image
            src={pillar.imageSrc}
            alt={pillar.imageAlt}
            fill
            sizes="(max-width: 1023px) 160px, 160px"
            className="object-cover"
          />
        </div>
      </article>
    </div>
  );

  if (!shouldAnimate) {
    return content;
  }

  const initial = { opacity: 0, x: config.x, y: config.y, scale: 0.8 };
  const enterState = { opacity: 1, x: 0, y: 0, scale: 1 };
  const exitState = { opacity: 0, x: -config.x * 0.2, y: -config.y * 0.2, scale: 0.9 };

  const targetState = isEntering
    ? enterState
    : isExiting
      ? exitState
      : initial;

  const transition = isEntering
    ? {
        duration: 0.3,
        delay: config.delay,
        ease: [0.22, 1, 0.36, 1] as const,
      }
    : isExiting
      ? {
          duration: 0.25,
          delay: 0,
          ease: [0.4, 0, 0.85, 0.25] as const,
        }
      : { duration: 0.01 };

  return (
    <motion.div
      initial={initial}
      animate={targetState}
      transition={transition}
    >
      {content}
    </motion.div>
  );
}

export default function Safeguarding() {
  const sectionRef = useRef<HTMLElement>(null);
  const stage = useStage();
  const isParentActive = useSectionActive();
  const [hasEntered, setHasEntered] = useState(false);

  // সেকশনটি স্ক্রল করে ভিউপোর্টে এলেই কেবল অ্যানিমেশন ট্রিগার হবে (অন্য স্টেজে গেলে রিসেট হবে)
  useEffect(() => {
    if (!isParentActive || stage?.phase === "gap") {
      setHasEntered(false);
      return;
    }

    const el = sectionRef.current;
    if (!el || stage?.phase !== "enter") return;

    const scrollRoot = el.closest('[data-scrollable="true"]');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      {
        root: scrollRoot ?? null,
        threshold: 0.12,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isParentActive, stage?.phase]);

  // প্যারেন্ট অ্যাক্টিভ এবং ভিউপোর্টে দৃশ্যমান হলে তবেই অ্যানিমেশন চালু হবে
  const isSafeguardingActive = isParentActive && hasEntered;

  // বেনিফিটস সেকশনের নিচে একই স্ক্রলযোগ্য স্টেজে সংযুক্ত (shrink-0 ও overflow-clip দিয়ে ওভারল্যাপ রোধ করা হয়েছে)
  return (
    <SectionActiveContext.Provider value={isSafeguardingActive}>
      <section
        ref={sectionRef}
        id="safeguarding"
        className="safeguarding-section relative w-full shrink-0 bg-transparent min-h-[100svh] pt-20 pb-14 sm:pt-24 sm:pb-16 md:pt-28 md:pb-20 lg:min-h-0 lg:pt-32 lg:pb-24 xl:pt-36 xl:pb-28 flex flex-col justify-center overflow-clip"
      >
      <div className="relative max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 w-full">
        {/* Main Hub-and-Spoke Layout (stacked cleanly on mobile) */}
        <div className="relative">
          {/* Desktop SVG Connector Layer: true 1:1 circular orbital ring, spokes & nodes */}
          <StaggerItem
            order={2}
            exitOrder={2}
            preset="pop"
            className="pointer-events-none hidden lg:flex items-center justify-center absolute inset-0 z-0"
          >
            <div className="w-[min(796px,94vh)] xl:w-[min(913px,101vh)] aspect-square">
              <svg
                viewBox="0 0 500 500"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Perfect circular dashed arcs forming a round halo around the hub */}
                {/* Top dashed arc with arrowhead pointing right */}
                <path
                  d="M 132 132 A 185 185 0 0 1 368 132"
                  fill="none"
                  stroke="#DFB3C4"
                  strokeWidth="2.6"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <path
                  d="M 374 126 L 368 132 L 374 138"
                  fill="none"
                  stroke="#DFB3C4"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Bottom dashed arc with arrowhead pointing right */}
                <path
                  d="M 132 368 A 185 185 0 0 0 368 368"
                  fill="none"
                  stroke="#DFB3C4"
                  strokeWidth="2.6"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <path
                  d="M 374 374 L 368 368 L 374 362"
                  fill="none"
                  stroke="#DFB3C4"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Left & right circular dashed arcs completing the round orbit */}
                <path
                  d="M 100 175 A 185 185 0 0 0 100 325"
                  fill="none"
                  stroke="#E8C6D4"
                  strokeWidth="2.3"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                />
                <path
                  d="M 400 175 A 185 185 0 0 1 400 325"
                  fill="none"
                  stroke="#E8C6D4"
                  strokeWidth="2.3"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                />

                {/* 4 Solid rose curved spokes radiating from center hub to ringed nodes */}
                <path
                  d="M 195 195 Q 160 160 132 132"
                  fill="none"
                  stroke="#C85A7F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M 305 195 Q 340 160 368 132"
                  fill="none"
                  stroke="#C85A7F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M 195 305 Q 160 340 132 368"
                  fill="none"
                  stroke="#C85A7F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M 305 305 Q 340 340 368 368"
                  fill="none"
                  stroke="#C85A7F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />

                {/* 4 Perfect circular ringed nodes */}
                <circle cx="132" cy="132" r="6" fill="#FFFEFE" stroke="#C85A7F" strokeWidth="2.9" />
                <circle cx="368" cy="132" r="6" fill="#FFFEFE" stroke="#C85A7F" strokeWidth="2.9" />
                <circle cx="132" cy="368" r="6" fill="#FFFEFE" stroke="#C85A7F" strokeWidth="2.9" />
                <circle cx="368" cy="368" r="6" fill="#FFFEFE" stroke="#C85A7F" strokeWidth="2.9" />
              </svg>
            </div>
          </StaggerItem>

          {/* Tablet Decorative Dashed Circular Ring Accent (md only) */}
          <div
            className="pointer-events-none hidden md:flex lg:hidden items-center justify-center absolute inset-x-0 bottom-0 top-[210px] z-0"
            aria-hidden="true"
          >
            <div className="w-[280px] h-[280px] rounded-full border-2 border-dashed border-[#DFB3C4]/80" />
          </div>

          {/* Mobile Vertical Center Dashed Connector Rail (< md) */}
          <div
            className="pointer-events-none block md:hidden absolute left-1/2 -translate-x-1/2 top-[148px] bottom-4 w-0 border-l-2 border-dashed border-[#DFB3C4]/90 z-0"
            aria-hidden="true"
          />

          {/* 2x2 Grid on Mobile/Tablet, 3-Column on Desktop */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_minmax(220px,280px)_1fr] xl:grid-cols-[1fr_minmax(250px,320px)_1fr] gap-y-5 md:gap-x-6 md:gap-y-10 lg:gap-4 xl:gap-6 items-stretch lg:items-center">
            {/* Left Column: Cards 01 & 03 */}
            <div className="safeguarding-col contents lg:flex lg:flex-col lg:gap-9 xl:gap-11 lg:order-1">
              {LEFT_PILLARS.map((pillar) => (
                <SafeguardingCard key={pillar.id} pillar={pillar} />
              ))}
            </div>

            {/* Center Hub (renders first on mobile/tablet, dead center on desktop) */}
            <div className="safeguarding-hub order-first md:col-span-2 lg:col-span-1 lg:order-2 flex flex-col items-center justify-center text-center px-2 py-0 md:py-1 lg:py-4 relative">
              {/* Flanking golden sparkles */}
              <StaggerItem
                order={1}
                exitOrder={3}
                preset="fadeScale"
                className="hidden sm:block absolute left-3 lg:left-2 top-[44%] pointer-events-none"
              >
                <FourPointSparkle className="w-4 h-4 xl:w-5 xl:h-5" />
              </StaggerItem>
              <StaggerItem
                order={2}
                exitOrder={2}
                preset="fadeScale"
                className="hidden sm:block absolute left-8 lg:left-6 bottom-[28%] pointer-events-none"
              >
                <FourPointSparkle className="w-3 h-3" />
              </StaggerItem>
              <StaggerItem
                order={1}
                exitOrder={3}
                preset="fadeScale"
                className="hidden sm:block absolute right-3 lg:right-2 top-[40%] pointer-events-none"
              >
                <FourPointSparkle className="w-4 h-4 xl:w-5 xl:h-5" />
              </StaggerItem>
              <StaggerItem
                order={2}
                exitOrder={2}
                preset="fadeScale"
                className="hidden sm:block absolute right-8 lg:right-6 bottom-[30%] pointer-events-none"
              >
                <FourPointSparkle className="w-3 h-3" />
              </StaggerItem>

              <StaggerItem order={0} exitOrder={4} preset="pop">
                <HeartHandsEmblem />
                <h2 className="safeguarding-title font-serif font-bold text-[25px] sm:text-[32px] md:text-[34px] lg:text-[26px] xl:text-[32px] 2xl:text-[34px] text-[#5D1333] tracking-[-0.02em] leading-[1.1] md:leading-[1.12]">
                  Child safeguarding,
                  <br />
                  privacy &amp; <br className="hidden lg:inline" />
                  parent trust
                </h2>
              </StaggerItem>

              {/* 3 golden stars under the heading */}
              <StaggerItem
                order={1}
                exitOrder={3}
                preset="fadeScale"
                className="mt-1.5 md:mt-2 lg:mt-3 flex items-center justify-center gap-1.5 md:gap-2"
              >
                <FivePointStar className="w-4 h-4 md:w-5 md:h-5 opacity-85" />
                <FivePointStar className="w-5 h-5 md:w-7 md:h-7" />
                <FivePointStar className="w-4 h-4 md:w-5 md:h-5 opacity-85" />
              </StaggerItem>
            </div>

            {/* Right Column: Cards 02 & 04 */}
            <div className="safeguarding-col contents lg:flex lg:flex-col lg:gap-9 xl:gap-11 lg:order-3">
              {RIGHT_PILLARS.map((pillar) => (
                <SafeguardingCard key={pillar.id} pillar={pillar} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom-Center Policy CTA Pill */}
        <StaggerItem
          order={12}
          exitOrder={0}
          preset="fadeUp"
          className="safeguarding-cta relative z-20 mt-4 md:mt-7 lg:mt-10 flex justify-center"
        >
          <a
            href="/policy"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E2452] hover:bg-[#821B42] text-white px-5 py-2.5 md:px-7 md:py-2.5 lg:px-6 lg:py-3 xl:px-8 xl:py-3.5 text-[13.5px] sm:text-base md:text-[15px] lg:text-base xl:text-lg font-semibold shadow-[0_10px_28px_rgba(147,18,72,0.28)] transition-colors duration-200"
          >
            <span>Read our policy in details</span>
            <ArrowRightIcon />
          </a>
        </StaggerItem>
      </div>
      </section>
    </SectionActiveContext.Provider>
  );
}
