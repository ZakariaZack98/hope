"use client";

// -------------------------------------------------------------------------------
// HOPE Curriculum Section
// -------------------------------------------------------------------------------
// The curriculum section for the HOPE homepage. Shows a 12-week curriculum overview
// with 3 phase cards (Health Foundations, Practical Skills, Community Service),
// a CTA button, and a certificate preview area with student illustration.
//
// Structure:
// - Header: decorative leaves, pill badge ("THE 12-WEEK JOURNEY"), title + subtitle
// - 3 CurriculumCards (Phase 01: Health Foundations, Phase 02: Practical Skills,
//   Phase 03: Community Service) with connecting arrows on desktop
// - Bottom CTA button + certificate preview card + PDF download link
//
// Visual style: Coral/teal/burgundy theme cards, soft pastel gradient background,
// floral line-art accents, rounded white containers with subtle shadows.
//
// Responsive: lg:grid-cols-3 for desktop 3-column grid, single column on mobile.
// ============================================================================
import React from "react";
import { motion, MotionConfig } from "motion/react";
import StaggerItem from "./StaggerItem";
import CurriculumCard from "./CurriculumCard";
import ProgramStructureGlance from "./curriculum/ProgramStructureGlance";
import Button from "./ui/Button";

// Text reveal matching the Hero slogan style: fade + slide-up, staggered per line
const textReveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.5 },
  transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

const textRevealDelay = (delay: number) => ({
  ...textReveal,
  transition: { ...textReveal.transition, delay },
});

// Card reveal, staggered per card index
const cardReveal = (index: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: {
    duration: 0.5,
    delay: 0.15 + index * 0.15,
    ease: [0.25, 0.46, 0.45, 0.94] as const,
  },
});

// Bottom CTA / certificate area: appears after the last card finishes
// (last card starts at 0.45s + 0.5s duration ≈ 0.95s)
const bottomReveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.55, delay: 1.0, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

function BookStethoscopeIcon() {
  return (
    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M6 6h10M6 10h10" />
      <circle cx="17" cy="15" r="2" />
      <path d="M15 15v2a2 2 0 0 0 2 2h1" />
    </svg>
  );
}

function MedicalKitIcon() {
  return (
    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="12" x="3" y="8" rx="2" />
      <path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M10 12h4M12 10v4" />
      <path d="M18.5 14.5c-.83 0-1.5.67-1.5 1.5 0 1.5 2 2.5 2 2.5s2-1 2-2.5c0-.83-.67-1.5-1.5-1.5-.41 0-.79.17-1.05.45-.26-.28-.64-.45-1.05-.45Z" />
    </svg>
  );
}

function GraduationCapIcon() {
  return (
    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </svg>
  );
}

export default function Curriculum() {
  return (
    <MotionConfig reducedMotion="user">
    {/* হিরো সেকশনের নিচে সাধারণ স্ক্রলযোগ্য সেকশন (কোনো scroll-snap নেই) */}
    <section
      id="journey"
      className="curriculum-section relative bg-transparent pt-8 pb-14 sm:pt-12 sm:pb-16 md:pt-12 md:pb-20 lg:pt-14 lg:pb-24 xl:pt-16 xl:pb-28"
    >
      <div className="relative max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <div className="curriculum-header text-center max-w-3xl mx-auto mb-3.5 sm:mb-6 lg:mb-5 xl:mb-8">
          {/* Pill Badge */}
          <StaggerItem order={0} exitOrder={3} preset="fadeDown">
            <div className="curriculum-badge inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#FFF0F5] border border-[#F2C4D8] text-[#8E1245] font-semibold text-[9.5px] sm:text-[11px] xl:text-xs tracking-[0.05em] uppercase mb-1.5 sm:mb-2.5 xl:mb-3 shadow-[0_2px_8px_rgba(147,18,72,0.06)]">
              <span aria-hidden="true">🌸</span>
              <span>THE 16-WEEK JOURNEY</span>
            </div>
          </StaggerItem>

          <StaggerItem order={1} exitOrder={2} preset="fadeUp">
            <h2 className="curriculum-title font-serif font-bold text-[26px] sm:text-[38px] md:text-[36px] lg:text-[34px] xl:text-[42px] 2xl:text-[48px] text-[#1F1A24] tracking-[-0.02em] leading-[1.08] mb-1.5 sm:mb-2">
              The 16-Week Curriculum <br className="sm:hidden" />
              <span className="text-[#8E1245]">at a Glance</span>
            </h2>

            <p className="curriculum-subtitle text-[11.5px] sm:text-[15px] md:text-[13.5px] lg:text-[14px] xl:text-[15.5px] text-[#5C4B53] leading-[1.35] sm:leading-[1.5] md:leading-[1.42] lg:leading-[1.5] max-w-[330px] mx-auto sm:max-w-none">
              12 online theory classes, 4 offline practical trainings, and compulsory camp service.{" "}
              <br className="hidden sm:inline" />
              Educate and refer, never diagnose.
            </p>
          </StaggerItem>
        </div>

        {/* 3 Curriculum Cards with Connecting Arrows */}
        <div className="curriculum-grid grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-5 lg:gap-4 xl:gap-6 items-center justify-items-center relative mb-3.5 md:mb-5 lg:mb-5 xl:mb-8 pl-[28px] md:max-w-[660px] md:mx-auto md:pl-[48px] lg:max-w-none lg:mx-0 lg:pl-0">
          {/* Mobile & Tablet Vertical Connector Rail: continuous colored lines, dots, right arrows & downward chevrons (< lg) */}
          <div
            className="pointer-events-none flex lg:hidden absolute left-0 top-0 bottom-0 w-[28px] md:w-[48px] flex-col z-10"
            aria-hidden="true"
          >
            {/* Segment 1: Coral (Card 1 dot → horizontal to Card 1, continuous vertical down to Card 2 top) */}
            <div className="relative flex-1">
              {/* Horizontal line into Card 1 */}
              <span className="absolute left-[10px] md:left-[18px] right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#E69495]" />
              {/* Continuous vertical line from Card 1 dot down to Card 2 top edge */}
              <span className="absolute left-[10px] md:left-[18px] -translate-x-1/2 top-1/2 -bottom-3 md:-bottom-5 w-[2px] bg-[#E69495]" />
              {/* Downward chevron positioned on the vertical line just above Card 2 */}
              <svg
                className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#C26A6C] absolute left-[10px] md:left-[18px] -translate-x-1/2 -bottom-[4px] md:-bottom-[6px]"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 4L6 8L9.5 4" />
              </svg>
              {/* Coral dot */}
              <span className="absolute left-[10px] md:left-[18px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-[#E69495] ring-[3px] md:ring-4 ring-[#F4DBDB]/70" />
            </div>

            {/* Segment 2: Teal (continuous vertical from Card 2 top → dot → horizontal arrow to Card 2 → continuous vertical down to Card 3 top) */}
            <div className="relative flex-1 mt-3 md:mt-5">
              {/* Continuous vertical line from Card 2 top edge to dot */}
              <span className="absolute left-[10px] md:left-[18px] -translate-x-1/2 top-0 bottom-1/2 w-[2px] bg-[#7BAAB0]" />
              {/* Continuous vertical line from dot down to Card 3 top edge */}
              <span className="absolute left-[10px] md:left-[18px] -translate-x-1/2 top-1/2 -bottom-3 md:-bottom-5 w-[2px] bg-[#7BAAB0]" />
              {/* Horizontal line + right arrowhead into Card 2 */}
              <span className="absolute left-[10px] md:left-[18px] right-[2px] md:right-[3px] top-1/2 -translate-y-1/2 h-[2px] bg-[#7BAAB0]" />
              <svg
                className="w-2.5 h-2.5 md:w-3 md:h-3 text-[#4A868B] absolute right-[1px] md:right-[2px] top-1/2 -translate-y-1/2"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4.5 2.5L8.5 6L4.5 9.5" />
              </svg>
              {/* Downward chevron positioned on the vertical line just above Card 3 */}
              <svg
                className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#4A868B] absolute left-[10px] md:left-[18px] -translate-x-1/2 -bottom-[4px] md:-bottom-[6px]"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 4L6 8L9.5 4" />
              </svg>
              {/* Teal dot */}
              <span className="absolute left-[10px] md:left-[18px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-[#7BAAB0] ring-[3px] md:ring-4 ring-[#D7EAEB]/80" />
            </div>

            {/* Segment 3: Burgundy (continuous vertical from Card 3 top → dot → horizontal arrow to Card 3) */}
            <div className="relative flex-1 mt-3 md:mt-5">
              {/* Continuous vertical line from Card 3 top edge to dot */}
              <span className="absolute left-[10px] md:left-[18px] -translate-x-1/2 top-0 bottom-1/2 w-[2px] bg-[#C97B9D]" />
              {/* Horizontal line + right arrowhead into Card 3 */}
              <span className="absolute left-[10px] md:left-[18px] right-[2px] md:right-[3px] top-1/2 -translate-y-1/2 h-[2px] bg-[#C97B9D]" />
              <svg
                className="w-2.5 h-2.5 md:w-3 md:h-3 text-[#8E3C60] absolute right-[1px] md:right-[2px] top-1/2 -translate-y-1/2"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4.5 2.5L8.5 6L4.5 9.5" />
              </svg>
              {/* Burgundy dot */}
              <span className="absolute left-[10px] md:left-[18px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-[#C97B9D] ring-[3px] md:ring-4 ring-[#ECD7E1]/80" />
            </div>
          </div>

          {/* Card 1 */}
          <StaggerItem
            order={2}
            exitOrder={2}
            preset="flipIn"
            className="w-full h-full flex justify-center"
          >
            <CurriculumCard
              phase="PHASE 01: HEALTH FOUNDATIONS"
              weeks="Classes 1–4"
              title="Learn Body & Health Basics"
              bullets={[
                "Classes 1–4: Ethics, puberty, menstrual health & nutrition",
                "Practical 1: Basic First Aid (cuts, burns, sprain & bites)",
                "45-min weekly doctor-led classes with myth checks",
              ]}
              bottomTag="✨ Written Consent & Parent Orientation"
              theme="coral"
              icon={<BookStethoscopeIcon />}
            />
          </StaggerItem>

          {/* Arrow 1 -> 2 (Desktop only) */}
          <StaggerItem
            order={3}
            exitOrder={1}
            preset="fadeScale"
            className="hidden lg:flex items-center justify-center text-[#E25859]/65 pointer-events-none absolute top-1/2 -translate-y-1/2 left-[calc(33.333%-10px)] z-10"
          >
            <ArrowRightIcon />
          </StaggerItem>

          {/* Card 2 */}
          <StaggerItem
            order={3}
            exitOrder={1}
            preset="flipIn"
            className="w-full h-full flex justify-center"
          >
            <CurriculumCard
              phase="PHASE 02: PRACTICAL SKILLS"
              weeks="Classes 5–8"
              title="Practice Life-Saving Care"
              bullets={[
                "Classes 5–8: Bones, hygiene, vaccines, diabetes & stress",
                "Practicals 2–3: CPR, choking & BP measurement",
                "Hands-on groups of 5 supervised by a doctor",
              ]}
              bottomTag="🩺 Free Gynaecologist Consult Included"
              theme="teal"
              icon={<MedicalKitIcon />}
            />
          </StaggerItem>

          {/* Arrow 2 -> 3 (Desktop only) */}
          <StaggerItem
            order={4}
            exitOrder={1}
            preset="fadeScale"
            className="hidden lg:flex items-center justify-center text-[#2A857D]/65 pointer-events-none absolute top-1/2 -translate-y-1/2 right-[calc(33.333%-10px)] z-10"
          >
            <ArrowRightIcon />
          </StaggerItem>

          {/* Card 3 */}
          <StaggerItem
            order={4}
            exitOrder={0}
            preset="flipIn"
            className="w-full h-full flex justify-center"
          >
            <CurriculumCard
              phase="PHASE 03: COMMUNITY SERVICE"
              weeks="Classes 9–12"
              title="Serve & Graduate"
              bullets={[
                "Classes 9–12: Digital wellness, safety & Ambassador pledge",
                "Practical 4 (observe only) + ≥1 AFF Free Medical Camp",
                "10/12 classes, all 4 practicals & ≥60% final quiz",
              ]}
              bottomTag="🎓 Health Ambassador Certificate"
              theme="burgundy"
              icon={<GraduationCapIcon />}
            />
          </StaggerItem>
        </div>

        {/* Program Structure at a Glance — ১৬-সপ্তাহের কার্ডের নিচে এবং Explore/Download বাটনের ঠিক উপরে */}
        <StaggerItem order={5} exitOrder={0} preset="fadeUp" className="mb-6 sm:mb-8 lg:mb-10 max-w-6xl mx-auto">
          <ProgramStructureGlance />
        </StaggerItem>

        {/* Bottom CTA & Certificate / Student Preview Area */}
        <StaggerItem order={6} exitOrder={0} preset="fadeUp">
          <div className="curriculum-footer flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-4 lg:gap-6 pt-2 md:pt-3 xl:pt-4 border-t border-[#F2DCE5]/60 max-w-6xl mx-auto">
            {/* Left / Center CTA */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <Button
                href="/curriculum"
                variant="primary"
                size="md"
                shape="pill"
                icon={<ArrowRightIcon />}
                iconPosition="right"
                className="bg-[#931248] hover:bg-[#7A0E3B] shadow-[0_10px_28px_rgba(147,18,72,0.26)] text-[13.5px] sm:text-base md:text-[15px] lg:text-base xl:text-lg px-5 py-2.5 md:px-7 md:py-2.5 lg:px-6 lg:py-3 xl:px-8 xl:py-3.5"
              >
                Explore Full 16-Week Curriculum
              </Button>
              <p className="text-[11px] sm:text-[13px] md:text-[13.5px] text-[#6E5B65] leading-[1.35] mt-1.5 md:mt-2 max-w-[300px] sm:max-w-md">
                View detailed lesson slides, safety protocols, and weekly session schedule on our dedicated curriculum page.
              </p>
            </div>

            {/* Right: Certificate Preview & PDF Download Link */}
            <div className="hidden lg:flex flex-col sm:flex-row items-center gap-4 xl:gap-6">
              <div className="text-center sm:text-right">
                <a
                  href="https://asianfertilityfoundation.org/wp-content/uploads/2026/12/HOPE-by-AFF-—-Full-Curriculum-Overview.pdf"
                  download="HOPE_AFF_12_Week_Curriculum.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-semibold text-[#931248] hover:text-[#7A0E3B] transition-colors underline underline-offset-4"
                >
                  <span>Download Curriculum Overview (PDF)</span>
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </a>
              </div>

              {/* Mini Certificate Card */}
              <div className="relative flex items-center bg-white/90 backdrop-blur-sm p-2.5 rounded-2xl border border-[#F2DCE5] shadow-[0_10px_30px_rgba(147,18,72,0.12)]">
                <div className="w-[165px] sm:w-[190px] xl:w-[210px] bg-white border border-[#E6D6DD] rounded-xl p-2 shadow-xs rotate-[-2deg]">
                  <div className="text-center">
                    <span className="text-[8px] font-bold tracking-widest text-[#931248] block">H&amp;PE</span>
                    <span className="text-[7.5px] font-serif font-bold text-[#1F1A24] block">Health Ambassador Certificate</span>
                    <div className="my-1 h-5 bg-[#FAF5F7] rounded flex items-center justify-center text-[6.5px] text-slate-500 italic">
                      Recipient Name Here
                    </div>
                    <div className="flex justify-between items-center text-[6px] text-slate-400 border-t border-slate-100 pt-1">
                      <span>Signature</span>
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-[5px] text-amber-700 font-bold">★</div>
                      <span>Director</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </StaggerItem>
      </div>
    </section>
    </MotionConfig>
  );
}
