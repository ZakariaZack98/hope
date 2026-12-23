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
      className={`curriculum-card relative bg-white rounded-[14px] md:rounded-[18px] border-[2px] lg:border-[3px] overflow-hidden shadow-[0_12px_32px_rgba(147,18,72,0.07)] flex flex-col transition-all duration-300 ${styles.cardBorder} w-full h-full max-w-none lg:max-w-[420px]`}
    >
      {/* Solid edge-to-edge colored top header band */}
      <div
        className={`curriculum-card-band relative w-full h-[26px] md:h-[36px] lg:h-[52px] xl:h-[58px] shrink-0 flex items-center justify-end px-2.5 md:px-4 lg:block lg:px-0 ${styles.headerBg}`}
      >
        <span
          className={`static lg:absolute lg:top-2.5 lg:right-3 xl:top-3 xl:right-3.5 px-2 md:px-2.5 xl:px-3 py-0.5 xl:py-1 rounded-full text-[9px] md:text-[11px] xl:text-[11.5px] font-semibold shadow-xs ${styles.badgeBg}`}
        >
          {weeks}
        </span>
      </div>

      {/* Content wrapper: horizontal [Icon | Body] on base/md, vertical on lg */}
      <div className="flex flex-row items-center gap-2.5 md:gap-5 px-3 py-2 md:px-5 md:py-3.5 lg:flex-col lg:items-stretch lg:gap-0 lg:px-0 lg:py-0 flex-1">
        {/* Icon circle: left column on base/md, straddles band seam on lg */}
        <div className="curriculum-card-icon-wrap relative z-10 flex justify-center mt-0 lg:-mt-7 xl:-mt-8 shrink-0">
          <div
            className={`curriculum-card-icon w-11 h-11 md:w-[68px] md:h-[68px] lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-full flex items-center justify-center shadow-xs ${styles.iconBg}`}
          >
            {icon}
          </div>
        </div>

        {/* Left-aligned card body */}
        <div className="curriculum-card-body flex flex-col flex-1 p-0 lg:px-5 lg:pt-3 lg:pb-4 xl:px-6 xl:pt-4 xl:pb-5 text-left min-w-0">
          <span
            className={`curriculum-card-phase text-[8.5px] md:text-[10px] lg:text-[10.5px] xl:text-[11px] font-bold tracking-[0.04em] md:tracking-[0.05em] lg:tracking-[0.04em] uppercase mb-0 absolute top-[8px] left-[66px] md:top-[11px] md:left-[108px] z-10 lg:static lg:mb-1 ${styles.phaseColor}`}
          >
            {phase}
          </span>

          <h3 className="curriculum-card-title font-sans font-bold text-[15px] md:text-[19px] lg:text-[18px] xl:text-[20.5px] text-[#1F1A24] tracking-[-0.01em] leading-tight mb-1 md:mb-2 lg:mb-3 xl:mb-3.5">
            {title}
          </h3>

          <ul className="curriculum-card-list space-y-0.5 md:space-y-1 lg:space-y-1.5 xl:space-y-2 mb-1.5 md:mb-2.5 lg:mb-4 xl:mb-5">
            {bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start text-[10px] md:text-[12.5px] xl:text-[13.5px] text-[#352A31] leading-[1.3] md:leading-[1.4] lg:leading-[1.45]"
              >
                <span
                  className={`inline-block w-1 h-1 md:w-1.5 md:h-1.5 rounded-full mt-[5px] md:mt-[7px] mr-1.5 md:mr-2 shrink-0 ${styles.bulletDot}`}
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Compact inline pill tag */}
          <div
            className={`curriculum-card-tag mt-auto self-start inline-flex items-center gap-1 md:gap-1.5 rounded-full px-2 md:px-2.5 lg:px-3 py-0.5 lg:py-1 text-[9.5px] md:text-[11px] lg:text-[11.5px] xl:text-[12px] font-medium ${styles.tagBg}`}
          >
            <span>{bottomTag}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
