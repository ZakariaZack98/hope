import React from "react";
import Image from "next/image";
import SnapSection from "./SnapSection";
import StaggerItem from "./StaggerItem";
import Footer from "./Footer";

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

function ArrowRightIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </svg>
  );
}

interface DoctorProfile {
  name: string;
  credentials: string;
  role: string;
  experience: string;
  almaMater: string;
  imageSrc: string;
  imageAlt: string;
}

const DOCTORS: DoctorProfile[] = [
  {
    name: "Dr. Nusrat Rahman,",
    credentials: "MBBS",
    role: "Senior Consultant & Safeguarding Lead",
    experience: "10+ years experience •",
    almaMater: "Dhaka Medical College Alumna",
    imageSrc: "/doctors/Gemini_Generated_Image_d5a3b5e1c45afb82 (1).png",
    imageAlt: "Portrait of Dr. Nusrat Rahman, MBBS",
  },
  {
    name: "Dr. Farhana Yasmin,",
    credentials: "MBBS, MPH",
    role: "Adolescent Health Specialist",
    experience: "10+ years experience •",
    almaMater: "Dhaka Medical College Alumna",
    imageSrc: "/doctors/Gemini_Generated_Image_931d0d81bf56bbbe (1).png",
    imageAlt: "Portrait of Dr. Farhana Yasmin, MBBS, MPH",
  },
  {
    name: "Dr. Samina Chowdhury,",
    credentials: "MBBS",
    role: "Community Medicine Facilitator",
    experience: "3+ years experience •",
    almaMater: "Dhaka Medical College Alumna",
    imageSrc: "/doctors/Gemini_Generated_Image_45b205d5f87de021 (1).png",
    imageAlt: "Portrait of Dr. Samina Chowdhury, MBBS",
  },
];

const SESSION_HIGHLIGHTS = [
  { emoji: "🩺", text: "Meet the leading female doctors & coordinators" },
  { emoji: "📂", text: "Preview all 16-week chapters, slides & practical kits" },
  { emoji: "🛡️", text: "Q&A on safeguarding, privacy & camp supervision" },
  { emoji: "📋", text: "Learn how to support your daughter’s journey" },
];

export default function Orientation() {
  return (
    <SnapSection
      id="orientation"
      scrollable
      className="bg-transparent scroll-padding-top lg:scroll-padding-top-24"
    >
      <div className="orientation-section min-h-[100svh] lg:min-h-[100dvh] flex flex-col justify-center pt-[80px] pb-3 sm:py-16 md:pt-[90px] md:pb-4 lg:pt-[96px] lg:pb-8 xl:pt-[100px] xl:pb-10">
        <div className="relative max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 w-full">
        {/* Centered Header */}
        <div className="orientation-header text-center max-w-4xl mx-auto mb-2.5 sm:mb-6 md:mb-5 lg:mb-6 xl:mb-8">
          <StaggerItem order={0} exitOrder={4} preset="fadeDown">
            <div className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-[#FCEAF0] border border-[#ECCBD8] text-[#5C1F38] font-semibold text-[9.5px] sm:text-[11px] xl:text-xs tracking-[0.06em] uppercase mb-1.5 sm:mb-3 md:mb-2 lg:mb-3 shadow-[0_2px_8px_rgba(147,18,72,0.06)] mt-[50px]">
              <SparkleIcon />
              <span>MOTHERS&apos; ORIENTATION</span>
              <SparkleIcon />
            </div>
          </StaggerItem>

          <StaggerItem order={1} exitOrder={3} preset="fadeUp">
            <h2 className="orientation-title font-serif font-bold text-[23px] sm:text-[36px] md:text-[29px] lg:text-[38px] xl:text-[48px] 2xl:text-[52px] text-[#5D1333] tracking-[-0.02em] leading-[1.08] md:leading-[1.1] lg:leading-[1.08] mb-1 sm:mb-2.5 md:mb-1.5 lg:mb-2.5">
              Meet our female doctors at the Mothers’ Orientation.
            </h2>

            <p className="orientation-subtitle text-[11px] sm:text-[15.5px] md:text-[13.5px] lg:text-[15px] xl:text-[16.5px] text-[#3D3138] leading-[1.32] sm:leading-[1.5] md:leading-[1.4] lg:leading-[1.5] max-w-[330px] sm:max-w-2xl md:max-w-[560px] lg:max-w-2xl mx-auto">
              Preview the 16-week curriculum, review our safeguarding protocols, and meet our doctors in an open, welcoming session.
            </p>
          </StaggerItem>
        </div>

        {/* Main 2-Column Equal-Height Card Grid */}
        <div className="orientation-grid grid grid-cols-1 lg:grid-cols-2 gap-2.5 sm:gap-6 md:gap-4 lg:gap-6 xl:gap-8 items-stretch mb-2 sm:mb-5 md:mb-4 lg:mb-5 xl:mb-6 md:max-w-[660px] md:mx-auto lg:max-w-none lg:mx-0">
          {/* Left Card: Upcoming Session & RSVP */}
          <StaggerItem order={2} exitOrder={2} preset="fadeUp" className="h-full">
            <article className="orientation-card h-full bg-[#FFFCFD]/95 backdrop-blur-sm rounded-[18px] sm:rounded-[22px] border border-[#F0D9E2] shadow-[0_14px_34px_-10px_rgba(147,18,72,0.10)] p-3 sm:p-6 md:p-5 lg:p-6 xl:p-8 flex flex-col text-left">
              <span className="self-start inline-flex items-center rounded-full bg-[#F7DCE6] text-[#5D1333] px-2.5 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-[10.5px] xl:text-[11px] font-bold tracking-[0.05em] uppercase mb-1 sm:mb-3 md:mb-2 lg:mb-3">
                UPCOMING SESSION &bull; OPEN TO ALL MOTHERS
              </span>

              <h3 className="orientation-card-title font-serif font-bold text-[17px] sm:text-[25px] md:text-[21px] lg:text-[23px] xl:text-[27px] text-[#1F1A24] tracking-[-0.015em] leading-[1.15] mb-1.5 sm:mb-3.5 md:mb-2.5 lg:mb-3.5">
                Mothers’ Orientation &amp; Curriculum Preview
              </h3>

              {/* Schedule & Venue Strip */}
              <div className="rounded-xl bg-[#FBF3F6] border border-[#EED8E2] px-2.5 sm:px-3.5 py-1.5 sm:py-2.5 md:py-2 lg:py-2.5 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 text-[10.5px] sm:text-[13.5px] md:text-[13px] lg:text-[13.5px] xl:text-[14px] text-[#352A31] font-medium mb-2 sm:mb-4 md:mb-3 lg:mb-4 xl:mb-5">
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true">📅</span>
                  <span>Friday, 4:00 PM – 5:15 PM</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true">📍</span>
                  <span>Live Online &amp; Dhaka Center (Hybrid)</span>
                </span>
              </div>

              {/* 4 Session Highlights */}
              <ul className="space-y-1 sm:space-y-2.5 md:space-y-1.5 lg:space-y-2.5 xl:space-y-3 mb-2 sm:mb-5 md:mb-3.5 lg:mb-5 xl:mb-6">
                {SESSION_HIGHLIGHTS.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-2 sm:gap-2.5 text-[11px] sm:text-[13.5px] xl:text-[15px] text-[#2F252B] leading-[1.32] sm:leading-[1.45]"
                  >
                    <span className="text-[15px] xl:text-[16px] leading-none mt-0.5 shrink-0" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>

              {/* Full-width Burgundy RSVP CTA */}
              <div className="mt-auto">
                <a
                  href="/enroll"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A31C52] hover:bg-[#861442] text-white px-5 py-2.5 md:px-7 md:py-2.5 lg:px-6 lg:py-3 xl:px-8 xl:py-3.5 text-[13.5px] sm:text-base md:text-[15px] lg:text-base xl:text-lg font-semibold shadow-[0_12px_28px_rgba(147,18,72,0.28)] transition-colors duration-200"
                >
                  <span>Reserve Your Seat (Free RSVP)</span>
                  <ArrowRightIcon />
                </a>
                <p className="text-center text-[10px] sm:text-[11.5px] xl:text-[12.5px] text-[#5C4B53] mt-1 sm:mt-2.5 md:mt-2 lg:mt-2.5">
                  &bull; Completely free of cost &bull; Mother &amp; daughter welcome &bull;
                </p>
              </div>
            </article>
          </StaggerItem>

          {/* Right Card: Leading Physicians & Instructors */}
          <StaggerItem order={3} exitOrder={1} preset="fadeUp" className="h-full">
            <article className="orientation-card h-full bg-[#FFFCFD]/95 backdrop-blur-sm rounded-[18px] sm:rounded-[22px] border border-[#F0D9E2] shadow-[0_14px_34px_-10px_rgba(147,18,72,0.10)] p-3 sm:p-6 md:p-5 lg:p-6 xl:p-8 flex flex-col text-center">
              <h3 className="orientation-card-title font-serif font-bold text-[17px] sm:text-[24px] md:text-[21px] lg:text-[22px] xl:text-[25px] text-[#1F1A24] tracking-[-0.015em] leading-tight mb-1.5 sm:mb-5 md:mb-3 lg:mb-5 xl:mb-6">
                Leading Physicians &amp; Instructors
              </h3>

              {/* Vertical 3-row compact roster on mobile (<sm), 3-column portraits on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-3 md:gap-4 lg:gap-3 xl:gap-4 items-start mb-1.5 sm:mb-5 md:mb-3 lg:mb-5 xl:mb-6">
                {DOCTORS.map((doctor) => (
                  <div
                    key={doctor.name}
                    className="flex flex-row sm:flex-col items-center gap-3 sm:gap-0 px-2 py-1.5 sm:p-0 rounded-xl bg-[#FFF8F9] sm:bg-transparent text-left sm:text-center w-full"
                  >
                    <div className="orientation-doctor-circle relative shrink-0 sm:mx-auto w-12 h-12 sm:w-[112px] sm:h-auto md:w-[110px] lg:w-[112px] xl:w-[134px] 2xl:w-[148px] aspect-square mb-0 sm:mb-2.5 md:mb-2 lg:mb-2.5">
                      {/* Soft pink circle backdrop behind transparent portrait */}
                      <div
                        className="absolute inset-x-0.5 sm:inset-x-1 bottom-0 top-1 sm:top-2 rounded-full bg-[#F9DDE8]"
                        aria-hidden="true"
                      />
                      {/* Transparent PNG clipped along bottom circle arc */}
                      <div className="absolute inset-0 overflow-hidden rounded-b-full">
                        <Image
                          src={doctor.imageSrc}
                          alt={doctor.imageAlt}
                          fill
                          sizes="(max-width: 639px) 56px, 150px"
                          className="object-cover object-top scale-[1.04]"
                        />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[15px] sm:text-[13px] xl:text-[14px] font-bold text-[#2A0D1A] sm:text-[#1F1A24] leading-tight sm:leading-[1.25]">
                        {doctor.name} <br className="hidden sm:inline" />
                        {doctor.credentials}
                      </p>
                      <p className="text-[13px] sm:text-[11px] xl:text-[11.5px] font-medium text-[#5C3A47] sm:text-[#5C4B53] leading-snug sm:leading-[1.35] mt-0.5 sm:mt-1 sm:max-w-[165px] sm:mx-auto md:min-h-[30px] lg:min-h-0">
                        {doctor.role}
                      </p>
                      <p className="text-[13px] sm:text-[10.5px] xl:text-[11px] text-[#5C3A47] sm:text-[#6E5B65] leading-snug sm:leading-[1.35] mt-0.5 sm:mt-1.5">
                        {doctor.experience} <br className="hidden sm:inline" />
                        {doctor.almaMater}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Quote Pill */}
              <div className="mt-auto pt-0.5 sm:pt-1 flex justify-center">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF0F5] border border-[#EED8E2] px-3 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-[12px] xl:text-[13px] font-medium text-[#3D2531]">
                  <span aria-hidden="true">💬</span>
                  <span>“We’re here to answer every mother’s question.”</span>
                </p>
              </div>
            </article>
          </StaggerItem>
        </div>

        {/* Bottom Reassurance Strip */}
        <StaggerItem order={4} exitOrder={0} preset="fadeUp" className="flex justify-center">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl bg-white/92 backdrop-blur-sm border border-[#EED8E2] shadow-xs px-3 sm:px-5 py-1.5 sm:py-2 xl:py-2.5 text-[10.5px] sm:text-[13px] md:text-[12px] lg:text-[13px] xl:text-[13.5px] leading-[1.3] text-[#352A31] text-center">
            <span aria-hidden="true">💡</span>
            <span>
              <strong className="font-bold text-[#1F1A24]">Can’t make it?</strong>{" "}
              Register anyway to receive the recorded session and orientation guide via WhatsApp.
            </span>
          </div>
        </StaggerItem>
      </div>
      </div>

      {/* Extended scrollable Footer (no scroll-snap jump) */}
      <Footer />
    </SnapSection>
  );
}
