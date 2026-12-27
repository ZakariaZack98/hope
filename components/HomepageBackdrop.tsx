"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

export interface BlobState {
  colorClass: string;
  transformClass: string;
}

export interface SectionTheme {
  id: string;
  gradientClass: string;
  primaryBlob: BlobState;
  secondaryBlob: BlobState;
}

/**
 * Ambient background presets for homepage sections with dual shadowy floating blobs
 * featuring 3D depth scaling, rich berry/rose pink shades, and consistent soft opacity.
 */
export const SECTION_THEMES: SectionTheme[] = [
  {
    id: "hero",
    gradientClass:
      "bg-[radial-gradient(ellipse_at_50%_42%,#FBE4EE_0%,#FDF3F7_52%,#FFF9FB_100%)]",
    primaryBlob: {
      colorClass: "bg-[#C2527D]/30",
      transformClass: "translate-x-[30vw] -translate-y-[20vh] scale-[1.10]",
    },
    secondaryBlob: {
      colorClass: "bg-[#931248]/25",
      transformClass: "-translate-x-[35vw] translate-y-[25vh] scale-[0.70]",
    },
  },
  {
    id: "programme",
    gradientClass:
      "bg-[radial-gradient(ellipse_at_50%_40%,#FDEBF1_0%,#FEF6F9_54%,#FFFBFD_100%)]",
    primaryBlob: {
      colorClass: "bg-[#D0658F]/30",
      transformClass: "-translate-x-[30vw] translate-y-[20vh] scale-[0.75]",
    },
    secondaryBlob: {
      colorClass: "bg-[#B53D6D]/25",
      transformClass: "translate-x-[35vw] -translate-y-[25vh] scale-[1.15]",
    },
  },
  {
    id: "journey",
    gradientClass:
      "bg-[radial-gradient(ellipse_at_50%_35%,#F5DCEB_0%,#FAF0F6_52%,#FFF8FB_100%)]",
    primaryBlob: {
      colorClass: "bg-[#C2527D]/30",
      transformClass: "-translate-x-[35vw] -translate-y-[25vh] scale-[1.20]",
    },
    secondaryBlob: {
      colorClass: "bg-[#931248]/25",
      transformClass: "translate-x-[30vw] translate-y-[30vh] scale-[0.80]",
    },
  },
  {
    id: "safeguarding",
    gradientClass:
      "bg-[radial-gradient(ellipse_at_50%_46%,#FCE8EF_0%,#FDF4F7_56%,#FFFAFC_100%)]",
    primaryBlob: {
      colorClass: "bg-[#C85A7F]/28",
      transformClass: "translate-x-[26vw] -translate-y-[18vh] scale-[0.95]",
    },
    secondaryBlob: {
      colorClass: "bg-[#931248]/22",
      transformClass: "-translate-x-[28vw] translate-y-[22vh] scale-[1.05]",
    },
  },
  {
    id: "benefits",
    gradientClass: "bg-[#FFF5F7]",
    primaryBlob: {
      colorClass: "bg-[#C85A7F]/22",
      transformClass: "-translate-x-[20vw] -translate-y-[16vh] scale-[1.0]",
    },
    secondaryBlob: {
      colorClass: "bg-[#931248]/18",
      transformClass: "translate-x-[24vw] translate-y-[18vh] scale-[0.95]",
    },
  },
  {
    id: "mission-governance",
    gradientClass: "bg-[#FFF5F7]",
    primaryBlob: {
      colorClass: "bg-[#C2527D]/20",
      transformClass: "translate-x-[22vw] -translate-y-[18vh] scale-[1.0]",
    },
    secondaryBlob: {
      colorClass: "bg-[#931248]/18",
      transformClass: "-translate-x-[24vw] translate-y-[20vh] scale-[0.92]",
    },
  },
  {
    id: "orientation",
    gradientClass:
      "bg-[radial-gradient(ellipse_at_50%_40%,#FBE6EF_0%,#FDF5F8_54%,#FFFAFC_100%)]",
    primaryBlob: {
      colorClass: "bg-[#C2527D]/26",
      transformClass: "-translate-x-[24vw] -translate-y-[16vh] scale-[1.08]",
    },
    secondaryBlob: {
      colorClass: "bg-[#B53D6D]/22",
      transformClass: "translate-x-[28vw] translate-y-[18vh] scale-[0.90]",
    },
  },
];

export interface HomepageBackdropProps {
  activeId?: string;
}

export default function HomepageBackdrop({ activeId }: HomepageBackdropProps) {
  const [observedId, setObservedId] = useState<string>(SECTION_THEMES[0].id);

  // On mobile (where SectionStage falls back to native scroll), sync via IntersectionObserver
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    if (mq.matches) return;

    const elements = SECTION_THEMES.map((theme) =>
      document.getElementById(theme.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setObservedId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -25% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentId = activeId ?? observedId;

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#FFF9FB]"
      aria-hidden="true"
    >
      {/* Cross-fading full-viewport gradient layers (zero seams between sections) */}
      {SECTION_THEMES.map((theme) => {
        const isActive = theme.id === currentId;
        return (
          <div
            key={theme.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${theme.gradientClass} ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          />
        );
      })}
    </div>
  );
}
