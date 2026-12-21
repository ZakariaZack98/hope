import React from "react";

export interface CurriculumCardProps {
  phase: string;
  weeks: string;
  title: string;
  description?: string;
  bullets: string[];
  bottomTag: string;
  theme: "coral" | "teal" | "burgundy";
  icon: React.ReactNode;
}

const THEME_STYLES = {
  coral: {
    cardBorder: "border-[#E6B0B0] hover:border-[#D98C8C]",
    headerBg: "bg-[#F4DBDB]",
    badgeBg: "bg-[#C26A6C] text-white",
    iconBg: "bg-[#F2A5A5] text-[#2C1A1B]",
    phaseColor: "text-[#B85759]",
    bulletDot: "bg-[#C26A6C]",
    tagBg: "bg-[#F8EBEB] text-[#4F2D2F]",
  },
  teal: {
    cardBorder: "border-[#7BAAB0] hover:border-[#4F8B91]",
    headerBg: "bg-[#D7EAEB]",
    badgeBg: "bg-[#4A868B] text-white",
    iconBg: "bg-[#9DCAD0] text-[#152B2E]",
    phaseColor: "text-[#3D797E]",
    bulletDot: "bg-[#4A868B]",
    tagBg: "bg-[#E4F2F3] text-[#214347]",
  },
  burgundy: {
    cardBorder: "border-[#D09CB3] hover:border-[#A85A7C]",
    headerBg: "bg-[#ECD7E1]",
    badgeBg: "bg-[#8E3C60] text-white",
    iconBg: "bg-[#C97B9D] text-[#2B121D]",
    phaseColor: "text-[#8A355A]",
    bulletDot: "bg-[#8E3C60]",
    tagBg: "bg-[#F3E6EC] text-[#4A2234]",
  },
};

export default function CurriculumCard({
  phase,
  weeks,
  title,
  bullets,
  bottomTag,
  theme,
  icon,
}: CurriculumCardProps) {
  const styles = THEME_STYLES[theme];

  return (
    <div
      className={`curriculum-card relative bg-white rounded-[18px] border-[3px] overflow-hidden shadow-[0_12px_32px_rgba(147,18,72,0.07)] flex flex-col transition-all duration-300 ${styles.cardBorder} w-full h-full max-w-[380px] lg:max-w-[420px]`}
    >
      {/* Solid edge-to-edge colored top header band */}
      <div className={`curriculum-card-band relative w-full h-[52px] xl:h-[58px] shrink-0 ${styles.headerBg}`}>
        <span
          className={`absolute top-2.5 right-3 xl:top-3 xl:right-3.5 px-2.5 py-0.5 xl:px-3 xl:py-1 rounded-full text-[11px] xl:text-[11.5px] font-semibold shadow-xs ${styles.badgeBg}`}
        >
          {weeks}
        </span>
      </div>

      {/* Centered icon circle straddling the header/body seam halfway */}
      <div className="curriculum-card-icon-wrap relative z-10 flex justify-center -mt-7 xl:-mt-8 shrink-0">
        <div
          className={`curriculum-card-icon w-14 h-14 xl:w-16 xl:h-16 rounded-full flex items-center justify-center shadow-xs ${styles.iconBg}`}
        >
          {icon}
        </div>
      </div>

      {/* Left-aligned card body */}
      <div className="curriculum-card-body flex flex-col flex-1 px-5 pt-3 pb-4 xl:px-6 xl:pt-4 xl:pb-5 text-left">
        <span
          className={`curriculum-card-phase text-[10.5px] xl:text-[11px] font-bold tracking-[0.04em] uppercase mb-1 ${styles.phaseColor}`}
        >
          {phase}
        </span>

        <h3 className="curriculum-card-title font-sans font-bold text-[19px] sm:text-[20px] lg:text-[18px] xl:text-[20.5px] text-[#1F1A24] tracking-[-0.01em] leading-tight mb-3 xl:mb-3.5">
          {title}
        </h3>

        <ul className="curriculum-card-list space-y-1.5 xl:space-y-2 mb-4 xl:mb-5">
          {bullets.map((bullet, idx) => (
            <li
              key={idx}
              className="flex items-start text-[12.5px] xl:text-[13.5px] text-[#352A31] leading-[1.45]"
            >
              <span
                className={`inline-block w-1.5 h-1.5 rounded-full mt-[7px] mr-2 shrink-0 ${styles.bulletDot}`}
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Compact inline pill tag */}
        <div
          className={`curriculum-card-tag mt-auto self-start inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] xl:text-[12px] font-medium ${styles.tagBg}`}
        >
          <span>{bottomTag}</span>
        </div>
      </div>
    </div>
  );
}
