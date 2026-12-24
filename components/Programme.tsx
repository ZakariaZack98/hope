"use client";

import React from "react";
import { motion } from "motion/react";
import SnapSection from "./SnapSection";
import StaggerItem from "./StaggerItem";

function SparkleIcon() {
  return (
    <svg
      className="w-3.5 h-3.5 text-[#D89A58] shrink-0"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2L14.2 8.8L21 11L14.2 13.2L12 20L9.8 13.2L3 11L9.8 8.8L12 2Z" />
      <path
        d="M19 3L19.8 5.2L22 6L19.8 6.8L19 9L18.2 6.8L16 6L18.2 5.2L19 3Z"
        opacity="0.7"
      />
    </svg>
  );
}

function LearnMiniIllustration() {
  return (
    <svg
      viewBox="0 0 80 80"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="80" height="80" fill="#FBEAF0" />
      {/* Chalkboard */}
      <rect x="34" y="14" width="38" height="28" rx="4" fill="#3B6B65" stroke="#8C624A" strokeWidth="2.5" />
      <path d="M41 24h16M41 30h12M41 36h20" stroke="#D9ECE9" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      <circle cx="62" cy="24" r="3" fill="#F4B2C8" />
      {/* Desk */}
      <rect x="30" y="54" width="44" height="6" rx="2" fill="#E3C7B8" />
      {/* Doctor */}
      <circle cx="24" cy="30" r="9" fill="#E6B08E" />
      <path d="M15 28c0-7 4-11 9-11s9 4 9 11c-2-3-5-4-9-4s-7 1-9 4Z" fill="#2B1F27" />
      <path d="M12 66c0-11 5-18 12-18s12 7 12 18Z" fill="#FFFFFF" stroke="#D8C2CC" strokeWidth="1.5" />
      <path d="M21 48v10M27 48v10" stroke="#931248" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="58" r="2.2" fill="#931248" />
      {/* Pointing arm */}
      <path d="M32 50L44 37" stroke="#E6B08E" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function PractiseMiniIllustration() {
  return (
    <svg
      viewBox="0 0 80 80"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="80" height="80" fill="#E8F4F5" />
      {/* Floor mat */}
      <ellipse cx="40" cy="64" rx="34" ry="8" fill="#C9E2E4" />
      {/* Training manikin */}
      <circle cx="24" cy="48" r="8" fill="#F2D7BD" stroke="#C5A38A" strokeWidth="1.2" />
      <rect x="32" y="42" width="32" height="18" rx="8" fill="#F2D7BD" stroke="#C5A38A" strokeWidth="1.2" />
      {/* Shirt */}
      <path d="M48 42h12a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6H48Z" fill="#7AB3B7" />
      {/* Hands pressing */}
      <path d="M40 16L43 44M52 16L48 44" stroke="#E0A582" strokeWidth="6" strokeLinecap="round" />
      <path d="M36 10h22v10H36Z" fill="#D45B6E" rx="4" />
      {/* Heartbeat pulse */}
      <path
        d="M52 28h5l2-4 3 8 2-4h6"
        fill="none"
        stroke="#931248"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServeMiniIllustration() {
  return (
    <svg
      viewBox="0 0 80 80"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="80" height="80" fill="#EEF3F7" />
      {/* Medical camp canopy */}
      <path d="M26 14L72 22v6H26Z" fill="#6F9BA1" />
      <path d="M32 28v32M66 28v32" stroke="#9EB5BA" strokeWidth="2.5" />
      {/* Welcome table */}
      <rect x="18" y="48" width="48" height="16" rx="2" fill="#E8D7C8" stroke="#C4AC98" strokeWidth="1.2" />
      <rect x="30" y="44" width="12" height="5" rx="1" fill="#FFFFFF" stroke="#D8C2CC" strokeWidth="1" />
      {/* Two volunteers */}
      <circle cx="26" cy="30" r="6.5" fill="#DFAA88" />
      <path d="M18 48c0-7 3-11 8-11s8 4 8 11Z" fill="#B85C7E" />
      <circle cx="48" cy="32" r="6.5" fill="#E6B698" />
      <path d="M40 48c0-6 3-10 8-10s8 4 8 10Z" fill="#4A868B" />
      {/* Foliage accent */}
      <circle cx="14" cy="24" r="8" fill="#8FB89E" opacity="0.7" />
      <circle cx="10" cy="34" r="6" fill="#7CA88D" opacity="0.7" />
      <circle cx="60" cy="38" r="5.5" fill="#931248" opacity="0.16" />
    </svg>
  );
}

interface JourneyPart {
  id: string;
  badge: string;
  title: string;
  icons: string;
  description: string;
  tags: string[];
  illustration: React.ReactNode;
  offsetClass: string;
  enterOrder: number;
  exitOrder: number;
}

const JOURNEY_PARTS: JourneyPart[] = [
  {
    id: "learn",
    badge: "01 / LEARN",
    title: "1. Learn",
    icons: "🩺 📖 💻",
    description:
      "Twelve 45-minute doctor-led online theory classes covering body literacy, nutrition, mental wellbeing, and safety.",
    tags: ["Class 8–9", "Anonymous Q&A", "Free Gynae Consult"],
    illustration: <LearnMiniIllustration />,
    offsetClass: "lg:mt-16 lg:mb-0 xl:mt-20 xl:mb-0",
    enterOrder: 2,
    exitOrder: 2,
  },
  {
    id: "practise",
    badge: "02 / PRACTISE",
    title: "2. Practise",
    icons: "🧰 💓",
    description:
      "Four offline, doctor-supervised practical trainings in groups of five covering first aid, CPR, BP, and glucose awareness.",
    tags: ["Groups of 5", "Zero Invasive Procedures", "Doctor-Supervised"],
    illustration: <PractiseMiniIllustration />,
    offsetClass: "lg:mt-8 lg:mb-8 xl:mt-10 xl:mb-10",
    enterOrder: 3,
    exitOrder: 1,
  },
  {
    id: "serve",
    badge: "03 / SERVE",
    title: "3. Serve",
    icons: "👋 📋 🏥",
    description:
      "At least one compulsory AFF free medical camp shift supporting registration, guidance, and handwashing demos.",
    tags: ["Welcome Desks & Leaflets", "1:5 Supervisor Ratio", "Free Medical Camp"],
    illustration: <ServeMiniIllustration />,
    offsetClass: "lg:mt-0 lg:mb-16 xl:mt-0 xl:mb-20",
    enterOrder: 4,
    exitOrder: 0,
  },
];

export default function Programme() {
  return (
    <SnapSection
      id="programme"
      className="programme-section bg-transparent min-h-[100svh] pt-[68px] pb-4 sm:py-20 md:min-h-[100svh] md:pt-[76px] md:pb-6 lg:min-h-0 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8 flex flex-col justify-center"
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <div className="programme-header text-center max-w-3xl mx-auto mb-4 sm:mb-8 md:mb-8 lg:mb-6 xl:mb-8">
<StaggerItem order={0} exitOrder={4} preset="fadeDown">
              <div className="programme-badge hidden sm:inline-flex items-center gap-1.5 px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#FDF2F6] border border-[#ECCBD8] text-[#4E1B30] font-semibold text-[10px] sm:text-[11px] xl:text-xs tracking-[0.06em] uppercase mb-2 sm:mb-3 shadow-[0_2px_8px_rgba(147,18,72,0.06)]">
                <SparkleIcon />
                <span>THE 16-WEEK EXPERIENCE</span>
                <SparkleIcon />
              </div>
            </StaggerItem>

          <StaggerItem order={1} exitOrder={3} preset="fadeUp">
            <h2 className="programme-title font-serif font-bold text-[24px] sm:text-[42px] md:text-[40px] lg:text-[40px] xl:text-[50px] 2xl:text-[54px] text-[#7A103D] tracking-[-0.02em] leading-[1.08] mb-1.5 sm:mb-2.5 lg:mb-3">
              Three parts of <br className="sm:hidden" />
              the HOPE journey.
            </h2>

            <p className="programme-subtitle text-[12.5px] sm:text-[15.5px] md:text-[14px] lg:text-[15px] xl:text-[17px] text-[#3B2E35] leading-[1.4] sm:leading-[1.5] md:leading-[1.45] lg:leading-[1.5] max-w-[340px] mx-auto sm:max-w-none">
              One 45-minute online class per week, 4 offline practical trainings, and real community service.
            </p>
          </StaggerItem>
        </div>

        {/* Stepped 3-Card Grid with Curved Ribbon & Milestone Dots */}
        <div className="relative pt-0 sm:pt-4 md:pt-0 md:max-w-[660px] md:mx-auto lg:max-w-none lg:mx-0 lg:pt-12">
          {/* Desktop Curved Ribbon & 3 Milestone Dots (Positioned absolutely above cards so it is never hidden) */}
          <StaggerItem
            order={2}
            exitOrder={2}
            preset="fadeScale"
            className="programme-ribbon pointer-events-none hidden lg:block absolute top-0 left-0 w-full h-16 xl:h-20 z-20"
          >
            <svg
              viewBox="0 0 1200 100"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
              aria-hidden="true"
            >
              {/* Left path segment: from middle dot (600, 42) to left dot (184, 75) */}
              <motion.path
                d="M 600 42 C 460 42, 325 20, 184 75"
                fill="none"
                stroke="#D89AB3"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2.2, ease: "easeInOut", delay: 2.1 }}
              />
              {/* Right path segment: from middle dot (600, 42) to right dot (1016, 22) */}
              <motion.path
                d="M 600 42 C 740 42, 865 -12, 1016 22"
                fill="none"
                stroke="#D89AB3"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2.2, ease: "easeInOut", delay: 2.1 }}
              />

              {/* Milestone Dot 1 */}
              <circle cx="184" cy="75" r="15" fill="#F2D2DF" opacity="0.75" />
              <circle cx="184" cy="75" r="7.5" fill="#931248" />
              {/* Milestone Dot 2 (Middle) */}
              <circle cx="600" cy="42" r="15" fill="#F2D2DF" opacity="0.75" />
              <circle cx="600" cy="42" r="7.5" fill="#931248" />
              {/* Milestone Dot 3 */}
              <circle cx="1016" cy="22" r="15" fill="#F2D2DF" opacity="0.75" />
              <circle cx="1016" cy="22" r="7.5" fill="#931248" />
            </svg>
          </StaggerItem>

          {/* Tablet Vertical S-Ribbon & Perfectly Circular Milestone Dots (md only, hidden on mobile < 768px) */}
          <div
            className="pointer-events-none hidden md:block lg:hidden absolute left-0 top-0 bottom-0 w-[68px] z-10"
            aria-hidden="true"
          >
            {/* Stretched vertical S-curve connector line */}
            <svg
              viewBox="0 0 68 624"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <path
                d="M 22 96 C 48 160, 12 248, 40 312 C 12 376, 48 464, 22 528"
                fill="none"
                stroke="#D89AB3"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Dot 1 + horizontal tick into Card 1 */}
            <span className="absolute left-[22px] right-0 top-[15.4%] -translate-y-1/2 h-[2px] bg-[#E8B8CB]" />
            <span className="absolute left-[22px] top-[15.4%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#F2D2DF]/80 flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-[#931248]" />
            </span>

            {/* Dot 2 + horizontal tick into Card 2 (shifted slightly right on wave) */}
            <span className="absolute left-[40px] right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#E8B8CB]" />
            <span className="absolute left-[40px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#F2D2DF]/80 flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-[#931248]" />
            </span>

            {/* Dot 3 + horizontal tick into Card 3 */}
            <span className="absolute left-[22px] right-0 top-[84.6%] -translate-y-1/2 h-[2px] bg-[#E8B8CB]" />
            <span className="absolute left-[22px] top-[84.6%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#F2D2DF]/80 flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-[#931248]" />
            </span>
          </div>

          <div className="programme-grid relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-3.5 sm:gap-6 md:pl-[68px] lg:pl-0 lg:gap-10 xl:gap-14 2xl:gap-16 items-stretch">
            {JOURNEY_PARTS.map((part) => (
              <StaggerItem
                key={part.id}
                order={part.enterOrder}
                exitOrder={part.exitOrder}
                preset="fadeUp"
                className={`programme-card-wrap ${part.offsetClass}`}
              >
                <article className="programme-card bg-[#FFFDFD]/95 backdrop-blur-sm rounded-[18px] sm:rounded-[20px] border border-[#F0D9E2] shadow-[0_14px_38px_-10px_rgba(122,16,61,0.10)] p-4 sm:p-6 md:p-5 lg:p-6 xl:p-7 lg:min-h-[250px] xl:min-h-[280px] flex flex-col h-full text-left transition-colors duration-300 hover:border-[#DFB1C4]">
                  {/* Top row: Phase badge + rounded mini-illustration */}
                  <div className="flex items-start justify-between gap-2 sm:gap-3 mb-1.5 sm:mb-2">
                    <span className="inline-flex items-center rounded-full bg-[#931248] text-white px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9.5px] sm:text-[10.5px] xl:text-[11px] font-bold tracking-[0.06em] uppercase shadow-xs">
                      {part.badge}
                    </span>
                    <div className="programme-card-illu w-14 h-14 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] lg:w-16 lg:h-16 xl:w-[76px] xl:h-[76px] rounded-[12px] sm:rounded-[14px] overflow-hidden border border-[#F2DCE5] bg-[#FDF1F5] shrink-0 shadow-xs">
                      {part.illustration}
                    </div>
                  </div>

                  {/* Card Heading */}
                  <h3 className="programme-card-title font-serif font-bold text-[20px] sm:text-[22px] md:text-[23px] lg:text-[22px] xl:text-[26px] text-[#7A103D] tracking-[-0.01em] leading-tight -mt-5 md:-mt-8 lg:-mt-5 xl:-mt-7 mb-1.5 sm:mb-2.5 md:mb-2 lg:mb-2.5 flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    <span>{part.title}</span>
                    <span className="text-[16px] sm:text-[18px] xl:text-[21px]" aria-hidden="true">
                      {part.icons}
                    </span>
                  </h3>

                  {/* Body copy */}
                  <p className="programme-card-desc text-[12.5px] sm:text-[13px] md:text-[13.5px] lg:text-[13px] xl:text-[14.5px] text-[#2F252B] leading-[1.42] sm:leading-[1.52] md:leading-[1.48] lg:leading-[1.52] mb-2.5 sm:mb-4 md:mb-3 lg:mb-4 flex-1">
                    {part.description}
                  </p>

                  {/* Tag pills */}
                  <div className="programme-card-tags flex flex-wrap gap-1.5 xl:gap-2 mt-auto">
                    {part.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-[#F5E1E8] text-[#4A2635] px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] xl:text-[11.5px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    </SnapSection>
  );
}
