"use client";
// -------------------------------------------------------------------------------
// HOPE Hero Section
// -------------------------------------------------------------------------------
// The hero section for the HOPE homepage. Features animated background elements,
// centered headline with staggered text reveals, and dual floating CTA pills.
// Layout breakdown:
// - Left column: Programme badge + headline text (staggered fade-in)
// - Center area: Hero illustration image + decorative pink blob + floating pills
// - Right side: Overlapping info card with CTA buttons
//
// Key animations (Motion One):
// - floatSlow: pink blob behind image (8s infinite loop, subtle y+rotate)
// - floatPill: left floating pill (3.5s loop)
// - floatPillRight: right floating pill (4.2s loop)
// - floatRect: transparent rectangle behind image (5.5s loop)
// - Headline spans fade/slide-up in sequence (0.1s delays)
//
// Responsive: lg:pt-[72px] lg:pb-8 on desktop, pt-24 pb-16 on mobile
// ============================================================================
import Image from "next/image";
import React from "react";
import { motion, MotionConfig } from "motion/react";
import SnapSection from "./SnapSection";
import StaggerItem from "./StaggerItem";
import { useStage } from "./SectionStage";
import Pill from "./ui/Pill";
import Button from "./ui/Button";

function BadgeSparkleIcon() {
  return (
    <svg
      className="w-3.5 h-3.5 text-[#E8A361]"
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

function HeadlineSparkleIcon() {
  return (
    <svg
      className="w-7 h-7 sm:w-8 sm:h-8 text-[#D885A3] inline-block ml-1.5 -mt-1"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6L12 1.5Z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      className="w-3.5 h-3.5"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 8h10" />
      <path d="M9.5 4.5L13 8l-3.5 3.5" />
    </svg>
  );
}

// Ambient float animations (base rotation lives on outer wrapper so Motion never overrides it)
const floatSlow = {
  animate: { y: [-8, 8, -8] },
  transition: { duration: 7.5, repeat: Infinity, ease: "easeInOut" as const },
};

const floatPill = {
  animate: { y: [-6, 6, -6] },
  transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" as const },
};

const floatRect = {
  animate: { y: [-5, 5, -5], x: [-2, 2, -2] },
  transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" as const },
};

const floatPillRight = {
  animate: { y: [-7, 7, -7], x: [1.5, -1.5, 1.5] },
  transition: { duration: 4.2, repeat: Infinity, ease: "easeInOut" as const },
};

// হিরো কম্পোনেন্টের প্রপস: হিরোর নিচে স্ক্রলযোগ্য কন্টেন্ট (যেমন ১৬-সপ্তাহের জার্নি) রেন্ডার করতে children গ্রহণ করে
export interface HeroProps {
  children?: React.ReactNode;
}

export default function Hero({ children }: HeroProps) {
  const stage = useStage();

  return (
    <MotionConfig reducedMotion="never">
      <SnapSection
        id="hero"
        scrollable
        className="bg-transparent overflow-x-clip"
      >
        <div className="min-h-[100svh] lg:min-h-[100dvh] flex flex-col justify-center pt-16 pb-8 sm:pt-20 sm:pb-12 md:pt-[72px] md:pb-6 lg:pt-[64px] lg:pb-6 xl:pt-16 xl:pb-8">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-9 lg:gap-4 xl:gap-6">
            {/* Left Column: Programme Pill + Stacked Serif Headline */}
            <div className="relative w-full lg:w-auto shrink-0 text-center lg:text-left z-20">
              <StaggerItem order={0} exitOrder={3} preset="fadeDown">
                <Pill variant="badge" size="md" icon={<BadgeSparkleIcon />}>
                  16-WEEK HEALTH &amp; EMPOWERMENT PROGRAMME
                </Pill>
              </StaggerItem>

              <StaggerItem order={1} exitOrder={2} preset="fadeUp">
                <h1 className="mt-5 sm:mt-6 md:mt-6 lg:mt-5 xl:mt-6 font-serif font-bold tracking-[-0.02em] leading-[1.06] lg:leading-[1.03] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[clamp(2.875rem,4.05vw,3.875rem)]">
                  <span className="block">
                    <span className="text-[#1F1A24] lg:block">Learn </span>
                    <span className="text-[#931248] lg:block">Health.</span>
                  </span>
                  <span className="block">
                    <span className="text-[#1F1A24] lg:block">Build </span>
                    <span className="text-[#931248] lg:block">Confidence.</span>
                  </span>
                  <span className="block">
                    <span className="text-[#1F1A24] lg:block">Inspire </span>
                    <span className="inline-flex items-center text-[#931248]">
                      Change.
                      <HeadlineSparkleIcon />
                    </span>
                  </span>
                </h1>
              </StaggerItem>
            </div>

            {/* Center & Right Composition: Anchored Photo + Overlapping Info Card */}
            <div className="flex flex-col items-center md:items-center lg:flex-row lg:items-start lg:justify-end relative shrink-0 w-full lg:w-auto">
              {/* Middle Hero Photo Card (anchors capsule blob, tilted frame, and pills) */}
              <StaggerItem
                order={2}
                exitOrder={1}
                preset="fadeScale"
                className="relative z-20 md:z-10 lg:z-20 w-full max-w-[420px] sm:max-w-[460px] md:max-w-none md:w-[496px] lg:w-[clamp(400px,39vw,580px)] shrink-0"
              >
                {/* Tilted Capsule / Stadium Blob — anchored behind photo */}
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center z-0"
                  aria-hidden="true"
                >
                  <div className="w-[70%] h-[138%] rotate-[30deg]">
                    <motion.div
                      className="w-full h-full rounded-full bg-[#ECCAD8]/65"
                      {...floatSlow}
                    />
                  </div>
                </div>

                {/* Tilted Translucent Rounded Frame — tightly aligned behind photo */}
                <div
                  className="pointer-events-none hidden sm:flex absolute inset-0 items-center justify-center z-[1]"
                  aria-hidden="true"
                >
                  <div className="w-[99%] h-[106%] -rotate-[5deg]">
                    <motion.div
                      className="w-full h-full rounded-[24px] border border-[#DFC1CF]/80 bg-white/25"
                      {...floatRect}
                    />
                  </div>
                </div>

                {/* Left Floating Pill — overlapping upper-left edge like reference */}
                <motion.div
                  className="absolute -left-2 sm:-left-9 md:-left-[52px] lg:-left-11 xl:-left-12 top-[17%] z-30"
                  {...floatPill}
                >
                  <Pill variant="floating" size="md" icon={<span aria-hidden="true">🩺</span>}>
                    Doctor-Led
                  </Pill>
                </motion.div>

                {/* Right Floating Pill — aligned on same line, sitting right above info card edge */}
                <motion.div
                  className="absolute -right-2 sm:-right-8 md:-right-[52px] lg:-right-10 xl:-right-11 top-[17%] z-30"
                  {...floatPillRight}
                >
                  <Pill variant="floating" size="md" icon={<span aria-hidden="true">🎒</span>}>
                    Class 8–9
                  </Pill>
                </motion.div>

                {/* White-Framed Hero Illustration */}
                <div className="relative z-10 rounded-[22px] p-1 bg-white/95 border border-white shadow-[0_24px_56px_-14px_rgba(147,18,72,0.22)]">
                  <div className="relative aspect-[4/3] w-full rounded-[18px] overflow-hidden bg-[#FCE7F3]">
                    <Image
                      src="/hero-image.avif"
                      alt="HOPE female health ambassadors illustration"
                      fill
                      sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) 496px, clamp(400px, 39vw, 580px)"
                      className="object-cover"
                      priority
                      fetchPriority="high"
                    />
                  </div>
                </div>
              </StaggerItem>

              {/* Right Overlapping Info Card — frosted glass classes live directly on StaggerItem so opacity never isolates backdrop-blur */}
              <StaggerItem
                order={3}
                exitOrder={0}
                preset="fadeUp"
                className="relative z-20 lg:z-10 w-[95%] max-w-[399px] sm:max-w-[437px] md:max-w-none md:w-[536px] lg:w-[clamp(300px,28.5vw,420px)] -mt-8 lg:mt-[clamp(76px,7vw,106px)] lg:-ml-10 xl:-ml-12 shrink-0 rounded-[22px] bg-white/30 backdrop-blur-md backdrop-saturate-150 border border-white/60 shadow-[0_18px_46px_-12px_rgba(147,18,72,0.12)]"
              >
                <div className="p-5 sm:p-6 md:p-6 lg:pl-14 lg:pr-5 lg:py-5 xl:pl-16 xl:pr-6 xl:py-6">
                  <p className="text-[13.5px] xl:text-[14.5px] leading-[1.6] text-[#2D2228]">
                    Empowering girls and building healthier communities in Dhaka.
                    HOPE is a 16-week programme for girls in Class 8–9
                    combining doctor-led online classes, hands-on trainings, and
                    free medical camp volunteering.
                  </p>

                  {/* Inner Meta & CTA Box */}
                  <div className="mt-4 rounded-xl border border-[#EFE0E7] bg-[#FBF6F8] p-3 xl:p-3.5">
                    <p className="text-[11px] xl:text-[11.5px] text-[#5C4B53] font-medium mb-2.5">
                      Class 8–9 &bull; 15 Girls/Batch &bull; Doctor-Led
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        href="/about"
                        variant="outline-burgundy"
                        shape="rounded"
                        size="sm"
                      >
                        Learn More
                      </Button>
                      <Button
                        href="#journey"
                        variant="outline"
                        shape="rounded"
                        size="sm"
                        icon={<ArrowRightIcon />}
                        iconPosition="right"
                      >
                        View Curriculum
                      </Button>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            </div>
          </div>
        </div>
        </div>

        {/* হিরোর নিচে স্ক্রল-স্ন্যাপ ছাড়াই সরাসরি স্ক্রলযোগ্য সেকশন (যেমন ১৬-সপ্তাহের জার্নি) */}
        {children}
      </SnapSection>
    </MotionConfig>
  );
}