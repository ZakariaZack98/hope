"use client";
import Image from "next/image";
import { motion } from "motion/react";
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

// Animation variants
const fadeSlideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

const fadeSlideUpDelay = (delay: number) => ({
  ...fadeSlideUp,
  transition: { ...fadeSlideUp.transition, delay },
});

const float = {
  animate: { y: [-10, 10, -10] },
  transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const },
};

const floatSlow = {
  animate: { y: [-15, 15, -15], rotate: [-2, 2, -2] },
  transition: { duration: 8, repeat: Infinity, ease: "easeInOut" as const },
};

const floatPill = {
  animate: { y: [-8, 8, -8] },
  transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" as const },
};

const floatRect = {
  animate: { y: [-6, 6, -6], x: [-3, 3, -3] },
  transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" as const },
};

const floatPillRight = {
  animate: { y: [-10, 10, -10], x: [2, -2, 2] },
  transition: { duration: 4.2, repeat: Infinity, ease: "easeInOut" as const },
};

const pulseGlow = {
  animate: { opacity: [0.3, 0.6, 0.3], scale: [1, 1.05, 1] },
  transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const },
};

export default function Hero() {
  return (
    <section className="relative overflow-auto lg:overflow-hidden bg-[radial-gradient(ellipse_at_50%_42%,#FBE4EE_0%,#FDF3F7_50%,#FFF9FB_100%)] h-auto lg:h-screen pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 flex flex-col lg:flex-row">
      {/* Subtle ambient background glow */}
      <motion.div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full bg-[#F9D5E5]/40 blur-3xl"
        aria-hidden="true"
        {...pulseGlow}
      />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 flex w-full lg:h-full lg:items-center">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 lg:gap-0">
          {/* Left Column: Programme Pill + Stacked Serif Headline */}
          <div className="w-full lg:w-[29%] shrink-0 pt-1 lg:pt-2 text-left z-20">
            <motion.div {...fadeSlideUpDelay(0.1)}>
              <Pill variant="badge" size="md" icon={<BadgeSparkleIcon />}>
                12-WEEK HEALTH &amp; EMPOWERMENT PROGRAMME
              </Pill>
            </motion.div>

            <motion.h1 className="mt-7 sm:mt-8 font-serif font-bold tracking-[-0.02em] leading-[1.05] text-[44px] sm:text-[54px] lg:text-[52px] xl:text-[58px]" {...fadeSlideUpDelay(0.2)}>
              <motion.span className="block text-[#1F1A24]" {...fadeSlideUpDelay(0)}>Learn</motion.span>
              <motion.span className="block text-[#931248]" {...fadeSlideUpDelay(0.1)}>Health.</motion.span>
              <motion.span className="block text-[#1F1A24]" {...fadeSlideUpDelay(0.2)}>Build</motion.span>
              <motion.span className="block text-[#931248]" {...fadeSlideUpDelay(0.3)}>Confidence.</motion.span>
              <motion.span className="block text-[#1F1A24]" {...fadeSlideUpDelay(0.4)}>Inspire</motion.span>
              <motion.span className="inline-flex items-center text-[#931248]" {...fadeSlideUpDelay(0.5)}>
                Change.
                <HeadlineSparkleIcon />
              </motion.span>
            </motion.h1>
          </div>

          {/* Center & Right Composition: Middle Hero Photo + Overlapping Info Card */}
          <div className="w-full lg:w-[71%] flex flex-col lg:flex-row items-center lg:items-start justify-center relative lg:mt-4">
            {/* Organic Pastel Pink Blob & Tilted Frame Behind Center Image */}
            <motion.div
              className="pointer-events-none absolute -top-10 left-1/2 lg:left-[34%] -translate-x-1/2 w-[340px] sm:w-[480px] lg:w-[540px] h-[380px] sm:h-[460px] rounded-[54%_46%_42%_58%/48%_56%_44%_52%] bg-[#F6D3E3]/65 rotate-[-14deg] z-0"
              aria-hidden="true"
              {...floatSlow}
            />
            <motion.div
              className="pointer-events-none hidden sm:block absolute top-1 left-1/2 lg:left-[33%] -translate-x-1/2 w-[420px] lg:w-[450px] h-[320px] lg:h-[340px] rounded-[28px] border border-[#EBC5D6]/70 bg-white/25 rotate-[-4deg] z-0"
              aria-hidden="true"
              {...floatRect}
            />

            {/* Middle Hero Photo Card */}
            <motion.div className="relative z-20 w-full max-w-[430px] sm:max-w-[460px] lg:w-[465px] shrink-0" {...fadeSlideUpDelay(0.3)}>
              {/* Left Floating Pill */}
              <motion.div className="absolute -left-2 sm:-left-10 top-10 sm:top-14 z-30" {...floatPill}>
                <Pill variant="floating" size="md" icon={<span aria-hidden="true">🩺</span>}>
                  Doctor-Led
                </Pill>
              </motion.div>

              {/* Right Floating Pill */}
              <motion.div className="absolute -right-2 sm:-right-10 top-10 sm:top-14 z-30" {...floatPillRight}>
                <Pill variant="floating" size="md" icon={<span aria-hidden="true">🎒</span>}>
                  Classes 8–12
                </Pill>
              </motion.div>

              {/* White-Framed Hero Illustration */}
              <div className="rounded-[24px] p-1.5 bg-white/95 border border-white shadow-[0_24px_60px_-14px_rgba(147,18,72,0.20)]">
                <div className="relative aspect-[4/3] w-full rounded-[19px] overflow-hidden bg-[#FCE7F3]">
                  <Image
                    src="/hero-image.avif"
                    alt="HOPE female health ambassadors illustration"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Overlapping Info Card */}
            <motion.div className="relative z-10 w-full max-w-[460px] lg:max-w-none lg:w-[420px] xl:w-[440px] mt-6 lg:mt-[76px] lg:-ml-16" {...fadeSlideUpDelay(0.5)}>
              <div className="bg-white/95 backdrop-blur-md rounded-[24px] border border-[#F2DCE5] shadow-[0_20px_50px_-12px_rgba(147,18,72,0.10)] p-6 sm:p-7 lg:pl-20 lg:pr-7 lg:py-7">
                <motion.p className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#2D2228]" {...fadeSlideUpDelay(0)}>
                  Empowering girls and building healthier communities in Dhaka.
                  HOPE is a 12-week programme for girls in Classes 8–12
                  combining female doctor-led classes, mentorship, and practical
                  health education.
                </motion.p>

                {/* Inner Meta & CTA Box */}
                <motion.div className="mt-5 rounded-2xl border border-[#F2DCE5] bg-[#FFF9FB] p-3.5 sm:p-4" {...fadeSlideUpDelay(0.1)}>
                  <motion.p className="text-[12px] text-[#5C4B53] font-medium mb-3" {...fadeSlideUpDelay(0)}>
                    Classes 8–12 &bull; Dhaka &bull; Female Doctor-Led
                  </motion.p>
                  <motion.div className="flex flex-wrap items-center gap-2.5" {...fadeSlideUpDelay(0.2)}>
                    <Button
                      href="#programme"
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
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}