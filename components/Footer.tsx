import React from "react";
import Link from "next/link";
import SubscribeForm from "./SubscribeForm";

function GlowingHopeLogo() {
  return (
    <div className="inline-flex items-start gap-2.5">
      <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
        <div
          className="absolute inset-0 rounded-full bg-[#E87A9E]/35 blur-md"
          aria-hidden="true"
        />
        <svg
          className="relative w-9 h-9"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 33.5S6.5 24.8 6.5 15.2a7.5 7.5 0 0 1 13.5-4.5 7.5 7.5 0 0 1 13.5 4.5C33.5 24.8 20 33.5 20 33.5Z"
            fill="#8F3356"
            stroke="#F4C0D2"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M20 14.2v9.6M15.2 19h9.6"
            stroke="#FFF4F8"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[28px] font-bold tracking-[0.04em] text-[#FFF5F8]">
          HOPE
        </span>
        <span className="text-[13px] font-medium text-[#EBCAD6] text-right mt-0.5 pr-0.5">
          আশা
        </span>
      </div>
    </div>
  );
}

function WarningIcon() {
  return (
    <svg
      className="w-4 h-4 text-[#EBCAD6] shrink-0 mt-0.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  );
}

const PROGRAMME_LINKS = [
  { label: "16-Week Curriculum", href: "/curriculum" },
  { label: "Mothers' Orientation", href: "/#orientation" },
  { label: "Hands-on Practical Labs", href: "/curriculum#practical-trainings" },
  { label: "Medical Camp Volunteering", href: "/curriculum#camp-volunteering" },
  { label: "Sponsored Seats Application", href: "/#fees-and-seats" },
  { label: "Batch Schedules & Dates", href: "/curriculum#structure" },
];

const SAFETY_LINKS = [
  { label: "Child Safeguarding Policy", href: "/policy#child-safeguarding" },
  { label: "Parental Consent Framework", href: "/policy#enrolment-consent" },
  { label: "Medical Ethics & Boundaries", href: "/policy#medical-ethics" },
  { label: "Code of Conduct for Staff", href: "/policy#safety-rules" },
  { label: "Parent FAQ & Handbook", href: "/faq" },
  { label: "Report a Safeguarding Concern", href: "/curriculum#helplines" },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "#facebook",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#youtube",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#instagram",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="3.8" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#linkedin",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.5 9H3.8v11h2.7V9ZM5.15 4.2a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3ZM20.2 13.7c0-3.2-1.7-4.9-4.1-4.9-1.9 0-2.7 1-3.2 1.8V9H10.2v11H13v-6c0-1.6.3-3.1 2.2-3.1 1.9 0 2.2 1.8 2.2 3.2V20h2.8v-6.3Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "#whatsapp",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.5 11.9a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.2-4.2A8.5 8.5 0 1 1 20.5 11.9Z" />
        <path d="M9.3 9.2c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.2.4.7 1.1 1.4 1.7.7.6 1.3.9 1.6 1 .2.1.4 0 .5-.1l.6-.7c.1-.2.3-.2.5-.1l1.5.7c.2.1.4.2.4.4 0 .2-.1 1-.6 1.4-.5.4-1.3.6-2 .5-.7-.1-1.9-.5-3.4-1.7-1.4-1.2-2.2-2.5-2.5-3.2-.3-.7-.2-1.7.2-2.5Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full mt-10">
      {/* Layered Curved Wave Transition Banner */}
      <div className="relative w-full -mb-px overflow-hidden">
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          className="block w-full h-[88px] sm:h-[104px] lg:h-[118px]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="footerWaveBg" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4F1E34" />
              <stop offset="50%" stopColor="#7C3450" />
              <stop offset="100%" stopColor="#4F1E34" />
            </linearGradient>
            <linearGradient id="footerWaveEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B3F5E" />
              <stop offset="50%" stopColor="#AC5878" />
              <stop offset="100%" stopColor="#8B3F5E" />
            </linearGradient>
          </defs>
          {/* Subtle warm blush upper wave lip */}
          <path
            d="M0 18 Q 360 -4 720 20 T 1440 14 L1440 130 L0 130 Z"
            fill="#F1D6D6"
            opacity="0.7"
          />
          {/* Main plum ribbon wave */}
          <path
            d="M0 28 Q 360 6 720 30 T 1440 24 L1440 130 L0 130 Z"
            fill="url(#footerWaveBg)"
          />
          {/* Subtle luminous bottom ribbon edge */}
          <path
            d="M0 112 Q 720 128 1440 112 L1440 130 L0 130 Z"
            fill="url(#footerWaveEdge)"
            opacity="0.45"
          />
        </svg>

        {/* Centered tagline inside the plum wave band */}
        <div className="absolute inset-x-0 bottom-3 sm:bottom-4 lg:bottom-5 px-4 pb-2 text-center">
          <p className="text-[11.5px] sm:text-[13.5px] lg:text-[15px] font-medium tracking-[0.01em] text-[#FFF4F8]">
            Empowering girls in Class 8–9 across Dhaka
            <span className="mx-2 sm:mx-3 text-[#E5B8C8]">&bull;</span>
            Doctor-Led
            <span className="mx-2 sm:mx-3 text-[#E5B8C8]">&bull;</span>
            100% Supervised
          </p>
        </div>
      </div>

      {/* Main Dark Plum Footer Body */}
      <div className="bg-[#28121D] text-[#F4E6EC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 lg:pt-14 lg:pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.45fr_0.95fr_1.05fr_1.25fr] gap-10 lg:gap-8 xl:gap-12">
            {/* Column 1: Brand, Mission, Disclaimer & Socials */}
            <div>
              <GlowingHopeLogo />

              <p className="mt-4 text-[14.5px] font-semibold text-white">
                AFF Health Ambassador Programme
              </p>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#D8C2CC] max-w-[330px]">
                An initiative of Asian Fertility Foundation (AFF), Dhaka.
                Empowering healthier futures through education, awareness, and
                community action.
              </p>

              {/* Important Principle Disclaimer Box */}
              <div className="mt-5 rounded-xl border border-[#6E3D53] bg-[#3B1C2B]/70 px-3.5 py-3 flex items-start gap-2.5 max-w-[340px]">
                <WarningIcon />
                <div className="text-[12px] leading-[1.48] text-[#EAD6DF]">
                  <span className="font-bold tracking-[0.03em] text-white block mb-0.5">
                    IMPORTANT PRINCIPLE:
                  </span>
                  A Health Ambassador educates and refers; she never diagnoses
                  or treats.
                </div>
              </div>

              {/* Social Buttons */}
              <div className="mt-5 flex items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="w-8 h-8 rounded-full bg-[#5B3B49] hover:bg-[#7A4B60] text-[#F5E8EE] flex items-center justify-center transition-colors duration-200"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Programme */}
            <div>
              <h3 className="text-[12px] font-bold tracking-[0.06em] uppercase text-white mb-4">
                PROGRAMME
              </h3>
              <ul className="space-y-2.5">
                {PROGRAMME_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2.5 text-[13px] text-[#E4D1DA] hover:text-white transition-colors"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#C87A9A] shrink-0" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Safety & Trust */}
            <div>
              <h3 className="text-[12px] font-bold tracking-[0.06em] uppercase text-white mb-4">
                SAFETY &amp; TRUST
              </h3>
              <ul className="space-y-2.5">
                {SAFETY_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2.5 text-[13px] text-[#E4D1DA] hover:text-white transition-colors"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#C87A9A] shrink-0" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Get in Touch & Subscribe */}
            <div>
              <h3 className="text-[12px] font-bold tracking-[0.06em] uppercase text-white mb-4">
                GET IN TOUCH
              </h3>
              <ul className="space-y-3 text-[13px] text-[#E4D1DA] mb-6">
                <li className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-[#C87A9A] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>Asian Fertility Foundation, Dhaka, Bangladesh</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-[#C87A9A] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <a href="mailto:info@asianfertilityfoundation.org" className="hover:text-white transition-colors">
                    info@asianfertilityfoundation.org
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-[#C87A9A] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                  <span>+880 17XX-XXXXXX (WhatsApp Helpline)</span>
                </li>
              </ul>

              <p className="text-[13px] font-semibold text-white mb-2.5">
                Subscribe for Batch Openings
              </p>
              <SubscribeForm />
              <p className="mt-2.5 text-[11.5px] leading-[1.45] text-[#C4AEB8]">
                Next pilot batch starting December 2026.
                <br />
                Max 15 girls per batch.
              </p>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-10 pt-5 border-t border-[#4B2B3A] flex flex-col md:flex-row items-center justify-between gap-3 text-[11.5px] sm:text-[12px] text-[#CBB5BE] text-center md:text-left">
            <div>
              <p>© 2026 Asian Fertility Foundation (AFF). All rights reserved.</p>
              <p className="text-[#AD95A0]">Registered Society No. AFF-Dhaka-2024.</p>
            </div>

            <p className="text-center max-w-xs text-[#CBB5BE]">
              HOPE Health Ambassador Programme is an educational and community
              outreach initiative.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-2 gap-y-1">
              <Link href="/policy#privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span aria-hidden="true">&bull;</span>
              <Link href="/policy#medical-ethics" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <span aria-hidden="true">&bull;</span>
              <Link href="/policy#child-safeguarding" className="hover:text-white transition-colors">
                Safeguarding Policy
              </Link>
              <span aria-hidden="true">&bull;</span>
              <Link href="/#orientation" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
