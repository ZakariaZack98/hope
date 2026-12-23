"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import SnapSection, { useSectionActive } from "./SnapSection";
import { useStage } from "./SectionStage";
import StaggerItem from "./StaggerItem";

function HeartHandsEmblem() {
  return (
    <svg
      className="w-12 h-12 xl:w-14 xl:h-14 mx-auto mb-2 text-[#8E204E] shrink-0"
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

function SafeguardingCard({ pillar }: { pillar: PillarData }) {
  const isLeft = pillar.side === "left";
  const stage = useStage();
  const isActive = useSectionActive();
  const prefersReducedMotion = useReducedMotion();

  const config = ANIMATION_CONFIGS[pillar.id] || { x: 0, y: 0, delay: 0 };
  const isEntering = isActive && stage?.phase === "enter";
  const isExiting = isActive && stage?.phase === "exit";

  const shouldAnimate = stage?.isDesktop && !prefersReducedMotion;

  const content = (
    <div className="relative w-full">
      {/* Top corner ribbon tab */}
      <div
        className={`absolute -top-3 z-20 inline-flex items-center px-3.5 py-1 rounded-full bg-[#C85A7F] text-white text-[10px] xl:text-[10.5px] font-bold tracking-[0.06em] uppercase shadow-[0_4px_12px_rgba(147,18,72,0.22)] ${
          isLeft ? "left-4 lg:left-5" : "right-4 lg:right-5"
        }`}
      >
        {pillar.ribbonLabel}
      </div>

      {/* Circular stat badge straddling top edge */}
      <div
        className={`safeguarding-stat absolute -top-5 xl:-top-6 z-20 w-[56px] h-[56px] xl:w-[66px] xl:h-[66px] rounded-full bg-[#FCF1F5] border-2 border-[#C85A7F] shadow-[0_6px_16px_rgba(147,18,72,0.12)] flex flex-col items-center justify-center text-center leading-none shrink-0 ${
          isLeft
            ? "right-5 lg:right-[10%]"
            : "left-5 lg:left-[10%]"
        }`}
      >
        <span className="text-[13px] xl:text-[15px] font-extrabold text-[#5D1333] tracking-tight">
          {pillar.statValue}
        </span>
        <span className="text-[7px] xl:text-[8px] font-bold text-[#8A355A] tracking-[0.05em] uppercase mt-0.5">
          {pillar.statSub}
        </span>
      </div>

      {/* Asymmetric D-shaped card (standard rounded card on mobile, mirrored dome on lg+) */}
      <article
        className={`safeguarding-card relative bg-[#FFFEFE]/95 backdrop-blur-sm border-2 border-[#E5B8C8] shadow-[0_14px_34px_-12px_rgba(147,18,72,0.14)] px-5 pt-7 pb-5 xl:px-6 xl:pt-8 xl:pb-5 flex flex-col sm:flex-row items-center gap-4 lg:gap-3 xl:gap-4 transition-colors duration-300 hover:border-[#C85A7F] ${
          isLeft
            ? "rounded-[22px] lg:rounded-l-[22px] lg:rounded-r-[160px]"
            : "rounded-[22px] lg:rounded-r-[22px] lg:rounded-l-[160px] sm:flex-row-reverse lg:flex-row-reverse"
        }`}
      >
        {/* Text column */}
        <div
          className={`flex-1 min-w-0 flex flex-col text-left ${
            isLeft ? "lg:pr-1" : "lg:pl-1"
          }`}
        >
          <h3 className="safeguarding-card-title font-serif font-bold text-[19px] sm:text-[20px] lg:text-[17px] xl:text-[20px] text-[#5D1333] leading-[1.15] pb-2 mb-2 border-b border-[#F1D8E2]">
            {pillar.title}
          </h3>

          <p className="safeguarding-card-desc text-[13px] lg:text-[12px] xl:text-[13px] text-[#352A31] leading-[1.48] mb-3">
            {pillar.description}
          </p>

          <span className="safeguarding-card-pill self-start inline-flex items-center gap-1.5 rounded-full bg-[#F8E9EF] border border-[#ECCBD8] text-[#5C1F38] px-3 py-1 text-[11px] xl:text-[11.5px] font-semibold">
            <span aria-hidden="true">{pillar.pillEmoji}</span>
            <span>{pillar.pillText}</span>
          </span>
        </div>

        {/* Illustration column */}
        <div
          className={`safeguarding-card-illu relative w-[150px] sm:w-[140px] lg:w-[126px] xl:w-[154px] aspect-[5/4] shrink-0 overflow-hidden rounded-2xl ${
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
  return (
    <SnapSection
      id="safeguarding"
      className="safeguarding-section bg-transparent py-16 sm:py-20 lg:py-24 flex flex-col justify-center"
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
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

          {/* 3-Column Grid on Desktop, Vertical Stack on Mobile */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_minmax(220px,280px)_1fr] xl:grid-cols-[1fr_minmax(250px,320px)_1fr] gap-8 lg:gap-4 xl:gap-6 items-center">
            {/* Left Column: Cards 01 & 03 */}
            <div className="safeguarding-col flex flex-col gap-9 lg:gap-9 xl:gap-11 order-2 lg:order-1">
              {LEFT_PILLARS.map((pillar) => (
                <SafeguardingCard key={pillar.id} pillar={pillar} />
              ))}
            </div>

            {/* Center Hub (renders first on mobile, dead center on desktop) */}
            <div className="safeguarding-hub order-1 lg:order-2 flex flex-col items-center justify-center text-center px-2 py-2 lg:py-4 relative">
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
                <h2 className="safeguarding-title font-serif font-bold text-[30px] sm:text-[34px] lg:text-[26px] xl:text-[32px] 2xl:text-[34px] text-[#5D1333] tracking-[-0.02em] leading-[1.12]">
                  Child safeguarding,
                  <br />
                  privacy &amp;
                  <br />
                  parent trust
                </h2>
              </StaggerItem>

              {/* 3 golden stars under the heading */}
              <StaggerItem
                order={1}
                exitOrder={3}
                preset="fadeScale"
                className="mt-3 flex items-center justify-center gap-2"
              >
                <FivePointStar className="w-5 h-5 opacity-85" />
                <FivePointStar className="w-7 h-7" />
                <FivePointStar className="w-5 h-5 opacity-85" />
              </StaggerItem>
            </div>

            {/* Right Column: Cards 02 & 04 */}
            <div className="safeguarding-col flex flex-col gap-9 lg:gap-9 xl:gap-11 order-3">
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
          className="safeguarding-cta fixed bottom-[5%] left-0 right-0 z-50 flex justify-center pointer-events-none"
        >
          <a
            href="#safeguarding-policy"
            className="inline-flex items-center gap-2 rounded-full bg-[#9E2452] hover:bg-[#821B42] text-white px-6 py-2.5 xl:px-7 xl:py-3 text-[13.5px] xl:text-[14.5px] font-semibold shadow-[0_10px_28px_rgba(147,18,72,0.28)] transition-colors duration-200 pointer-events-auto"
          >
            <span>Read our policy in details</span>
            <ArrowRightIcon />
          </a>
        </StaggerItem>
      </div>
    </SnapSection>
  );
}
