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
      className="bg-transparent"
    >
      <div className="orientation-section min-h-[100dvh] flex flex-col justify-center py-16 sm:py-20 lg:pt-[72px] lg:pb-8 xl:pt-20 xl:pb-10">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Centered Header */}
        <div className="orientation-header text-center max-w-4xl mx-auto mb-7 lg:mb-6 xl:mb-8">
          <StaggerItem order={0} exitOrder={4} preset="fadeDown">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FCEAF0] border border-[#ECCBD8] text-[#5C1F38] font-semibold text-[11px] xl:text-xs tracking-[0.06em] uppercase mb-3 shadow-[0_2px_8px_rgba(147,18,72,0.06)]">
              <SparkleIcon />
              <span>MOTHERS&apos; ORIENTATION</span>
              <SparkleIcon />
            </div>
          </StaggerItem>

          <StaggerItem order={1} exitOrder={3} preset="fadeUp">
            <h2 className="orientation-title font-serif font-bold text-[30px] sm:text-[40px] lg:text-[38px] xl:text-[48px] 2xl:text-[52px] text-[#5D1333] tracking-[-0.02em] leading-[1.08] mb-2.5">
              Meet our female doctors at the Mothers’ Orientation.
            </h2>

            <p className="orientation-subtitle text-[14px] sm:text-[15.5px] lg:text-[15px] xl:text-[16.5px] text-[#3D3138] leading-[1.5] max-w-2xl mx-auto">
              Preview the 16-week curriculum, review our safeguarding protocols, and meet our doctors in an open, welcoming session.
            </p>
          </StaggerItem>
        </div>

        {/* Main 2-Column Equal-Height Card Grid */}
        <div className="orientation-grid grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8 items-stretch mb-5 xl:mb-6">
          {/* Left Card: Upcoming Session & RSVP */}
          <StaggerItem order={2} exitOrder={2} preset="fadeUp" className="h-full">
            <article className="orientation-card h-full bg-[#FFFCFD]/95 backdrop-blur-sm rounded-[22px] border border-[#F0D9E2] shadow-[0_14px_34px_-10px_rgba(147,18,72,0.10)] p-6 xl:p-8 flex flex-col text-left">
              <span className="self-start inline-flex items-center rounded-full bg-[#F7DCE6] text-[#5D1333] px-3 py-1 text-[10.5px] xl:text-[11px] font-bold tracking-[0.05em] uppercase mb-3">
                UPCOMING SESSION &bull; OPEN TO ALL MOTHERS
              </span>

              <h3 className="orientation-card-title font-serif font-bold text-[22px] sm:text-[25px] lg:text-[23px] xl:text-[27px] text-[#1F1A24] tracking-[-0.015em] leading-[1.15] mb-3.5">
                Mothers’ Orientation &amp; Curriculum Preview
              </h3>

              {/* Schedule & Venue Strip */}
              <div className="rounded-xl bg-[#FBF3F6] border border-[#EED8E2] px-3.5 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] sm:text-[13.5px] xl:text-[14px] text-[#352A31] font-medium mb-4 xl:mb-5">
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
              <ul className="space-y-2.5 xl:space-y-3 mb-5 xl:mb-6">
                {SESSION_HIGHLIGHTS.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-2.5 text-[13.5px] xl:text-[15px] text-[#2F252B] leading-[1.45]"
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
                  href="#enroll"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#A31C52] hover:bg-[#861442] text-white px-6 py-3 xl:py-3.5 text-[14.5px] xl:text-[16px] font-semibold shadow-[0_12px_28px_rgba(147,18,72,0.28)] transition-colors duration-200"
                >
                  <span>Reserve Your Seat (Free RSVP)</span>
                  <ArrowRightIcon />
                </a>
                <p className="text-center text-[11.5px] xl:text-[12.5px] text-[#5C4B53] mt-2.5">
                  &bull; Completely free of cost &bull; Mother &amp; daughter welcome &bull;
                </p>
              </div>
            </article>
          </StaggerItem>

          {/* Right Card: Leading Physicians & Instructors */}
          <StaggerItem order={3} exitOrder={1} preset="fadeUp" className="h-full">
            <article className="orientation-card h-full bg-[#FFFCFD]/95 backdrop-blur-sm rounded-[22px] border border-[#F0D9E2] shadow-[0_14px_34px_-10px_rgba(147,18,72,0.10)] p-6 xl:p-8 flex flex-col text-center">
              <h3 className="orientation-card-title font-serif font-bold text-[22px] sm:text-[24px] lg:text-[22px] xl:text-[25px] text-[#1F1A24] tracking-[-0.015em] leading-tight mb-5 xl:mb-6">
                Leading Physicians &amp; Instructors
              </h3>

              {/* 3 Doctor Portraits with Soft Pink Circle Backdrop */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-3 xl:gap-4 items-start mb-5 xl:mb-6">
                {DOCTORS.map((doctor) => (
                  <div key={doctor.name} className="flex flex-col items-center">
                    <div className="orientation-doctor-circle relative mx-auto w-[124px] sm:w-[112px] xl:w-[134px] 2xl:w-[148px] aspect-square mb-2.5">
                      {/* Soft pink circle backdrop behind transparent portrait */}
                      <div
                        className="absolute inset-x-1 bottom-0 top-2 rounded-full bg-[#F9DDE8]"
                        aria-hidden="true"
                      />
                      {/* Transparent PNG clipped along bottom circle arc */}
                      <div className="absolute inset-0 overflow-hidden rounded-b-full">
                        <Image
                          src={doctor.imageSrc}
                          alt={doctor.imageAlt}
                          fill
                          sizes="(max-width: 639px) 130px, 150px"
                          className="object-cover object-top scale-[1.04]"
                        />
                      </div>
                    </div>

                    <p className="text-[13px] xl:text-[14px] font-bold text-[#1F1A24] leading-[1.25]">
                      {doctor.name}
                      <br />
                      {doctor.credentials}
                    </p>
                    <p className="text-[11px] xl:text-[11.5px] font-medium text-[#5C4B53] leading-[1.35] mt-1 max-w-[165px]">
                      {doctor.role}
                    </p>
                    <p className="text-[10.5px] xl:text-[11px] text-[#6E5B65] leading-[1.35] mt-1.5">
                      {doctor.experience}
                      <br />
                      {doctor.almaMater}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom Quote Pill */}
              <div className="mt-auto pt-1 flex justify-center">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF0F5] border border-[#EED8E2] px-4 py-1.5 text-[12px] xl:text-[13px] font-medium text-[#3D2531]">
                  <span aria-hidden="true">💬</span>
                  <span>“We’re here to answer every mother’s question.”</span>
                </p>
              </div>
            </article>
          </StaggerItem>
        </div>

        {/* Bottom Reassurance Strip */}
        <StaggerItem order={4} exitOrder={0} preset="fadeUp" className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-white/92 backdrop-blur-sm border border-[#EED8E2] shadow-xs px-4 sm:px-5 py-2 xl:py-2.5 text-[12px] sm:text-[13px] xl:text-[13.5px] text-[#352A31] text-center">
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
