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
import SnapSection from "./SnapSection";
import CurriculumCard from "./CurriculumCard";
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
    <SnapSection
      id="journey"
      className="bg-[radial-gradient(ellipse_at_50%_35%,#FFF0F5_0%,#FDF3F7_50%,#FFF9FB_100%)] py-16 sm:py-20 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8 overflow-x-clip"
    >
      {/* Background Decorative Leaves / Floral Line Art */}
      <div className="absolute top-16 left-6 w-28 h-40 opacity-25 pointer-events-none hidden lg:block">
        <svg viewBox="0 0 100 150" fill="none" stroke="#931248" strokeWidth="1.5">
          <path d="M50 150 C50 100, 20 80, 10 50 C5 35, 15 20, 30 20 C45 20, 50 35, 50 50 C50 35, 55 20, 70 20 C85 20, 95 35, 90 50 C80 80, 50 100, 50 150 Z" />
        </svg>
      </div>
      <div className="absolute bottom-6 right-6 w-32 h-44 opacity-25 pointer-events-none hidden lg:block">
        <svg viewBox="0 0 100 150" fill="none" stroke="#931248" strokeWidth="1.5">
          <path d="M50 0 C50 50, 80 70, 90 100 C95 115, 85 130, 70 130 C55 130, 50 115, 50 100 C50 115, 45 130, 30 130 C15 130, 5 115, 10 100 C20 70, 50 50, 50 0 Z" />
        </svg>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-8 xl:px-10 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 lg:mb-5 xl:mb-8">
          {/* Pill Badge */}
          <motion.div
            {...textRevealDelay(0)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0F5] border border-[#F2C4D8] text-[#8E1245] font-semibold text-[11px] xl:text-xs tracking-[0.05em] uppercase mb-2.5 xl:mb-3 shadow-[0_2px_8px_rgba(147,18,72,0.06)]"
          >
            <span aria-hidden="true">🌸</span>
            <span>THE 12-WEEK JOURNEY</span>
          </motion.div>

          <motion.h2
            className="font-serif font-bold text-[32px] sm:text-[40px] lg:text-[34px] xl:text-[42px] 2xl:text-[48px] text-[#1F1A24] tracking-[-0.02em] leading-[1.08] mb-2"
            {...textRevealDelay(0.1)}
          >
            <motion.span className="inline-block" {...textRevealDelay(0.1)}>
              The 12-Week Curriculum
            </motion.span>{" "}
            <motion.span className="inline-block text-[#8E1245]" {...textRevealDelay(0.2)}>
              at a Glance
            </motion.span>
          </motion.h2>

          <motion.p
            {...textRevealDelay(0.3)}
            className="text-[14px] sm:text-[15px] lg:text-[14px] xl:text-[15.5px] text-[#5C4B53] leading-[1.5]"
          >
            A simplified overview of how girls learn, practice, and serve.{" "}
            <br className="hidden sm:inline" />
            Doctor-led, age-appropriate, and designed around school schedules.
          </motion.p>
        </div>

        {/* 3 Curriculum Cards with Connecting Arrows */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-4 xl:gap-6 items-stretch justify-items-center relative mb-8 lg:mb-5 xl:mb-8">
          {/* Card 1 */}
          <motion.div {...cardReveal(0)} className="w-full flex justify-center">
            <CurriculumCard
              phase="PHASE 01: HEALTH FOUNDATIONS"
              weeks="Weeks 1–4"
              title="Learn Body & Health Basics"
              bullets={[
                "2 Online Doctor-Led Classes",
                "1 In-Person Practical Lab (Basic First Aid)",
                "Key topics: Body literacy, menstrual hygiene, emergency response.",
              ]}
              bottomTag="✨ Parent Orientation in Week 1"
              theme="coral"
              icon={<BookStethoscopeIcon />}
            />
          </motion.div>

          {/* Arrow 1 -> 2 (Desktop only) */}
          <div className="hidden lg:flex items-center justify-center text-[#E25859]/65 pointer-events-none absolute top-1/2 -translate-y-1/2 left-[calc(33.333%-10px)] z-10">
            <ArrowRightIcon />
          </div>

          {/* Card 2 */}
          <motion.div {...cardReveal(1)} className="w-full flex justify-center">
            <CurriculumCard
              phase="PHASE 02: PRACTICAL SKILLS"
              weeks="Weeks 5–8"
              title="Practice Life-Saving Care"
              bullets={[
                "2 Online Doctor-Led Classes",
                "2 In-Person Practical Labs (CPR & Vital Signs)",
                "Key topics: Emergency CPR, blood pressure, nutrition & mental wellbeing.",
              ]}
              bottomTag="🩺 Hands-on training on manikins"
              theme="teal"
              icon={<MedicalKitIcon />}
            />
          </motion.div>

          {/* Arrow 2 -> 3 (Desktop only) */}
          <div className="hidden lg:flex items-center justify-center text-[#2A857D]/65 pointer-events-none absolute top-1/2 -translate-y-1/2 right-[calc(33.333%-10px)] z-10">
            <ArrowRightIcon />
          </div>

          {/* Card 3 */}
          <motion.div {...cardReveal(2)} className="w-full flex justify-center">
            <CurriculumCard
              phase="PHASE 03: COMMUNITY SERVICE"
              weeks="Weeks 9–12"
              title="Serve & Graduate"
              bullets={[
                "2 Online Classes + 4 Medical Camp Shifts",
                "Supervised non-clinical volunteering in Dhaka",
                "Final Skills Assessment & Graduation",
              ]}
              bottomTag="🎓 QR-Verified Certificate Awarded"
              theme="burgundy"
              icon={<GraduationCapIcon />}
            />
          </motion.div>
        </div>

        {/* Bottom CTA & Certificate / Student Preview Area */}
        <motion.div
          {...bottomReveal}
          className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-6 pt-3 xl:pt-4 border-t border-[#F2DCE5]/60 max-w-6xl mx-auto"
        >
          {/* Left / Center CTA */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <Button
              href="#curriculum-details"
              variant="primary"
              size="md"
              shape="pill"
              icon={<ArrowRightIcon />}
              iconPosition="right"
              className="bg-[#931248] hover:bg-[#7A0E3B] shadow-[0_10px_28px_rgba(147,18,72,0.26)] text-sm sm:text-base xl:text-lg px-6 py-3 xl:px-8 xl:py-3.5"
            >
              Explore Full 12-Week Curriculum
            </Button>
            <p className="text-[12.5px] sm:text-[13.5px] text-[#6E5B65] mt-2 max-w-md">
              View detailed lesson slides, safety protocols, and weekly session schedule on our dedicated curriculum page.
            </p>
          </div>

          {/* Right: Certificate Preview & PDF Download Link */}
          <div className="flex flex-col sm:flex-row items-center gap-4 xl:gap-6">
            <div className="text-center sm:text-right">
              <a
                href="#download-pdf"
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
        </motion.div>
      </div>
    </SnapSection>
    </MotionConfig>
  );
}
