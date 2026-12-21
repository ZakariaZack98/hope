"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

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
];

export interface HomepageBackdropProps {
  activeId?: string;
}

export default function HomepageBackdrop({ activeId }: HomepageBackdropProps) {
  const [observedId, setObservedId] = useState<string>(SECTION_THEMES[0].id);
  const prefersReducedMotion = useReducedMotion();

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
  const activeTheme =
    SECTION_THEMES.find((theme) => theme.id === currentId) ?? SECTION_THEMES[0];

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

      {/* Dual 3D Floating Blobs with Lighter Consistent Opacity & Wide Range */}
      {/* Primary Blob (Large Ellipse) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(740px,62vw)] h-[min(600px,68vh)]">
        <div
          className={`w-full h-full transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform ${activeTheme.primaryBlob.transformClass}`}
        >
          <motion.div
            className={`w-full h-full rounded-full blur-3xl transition-colors duration-[1200ms] ease-out motion-reduce:transition-none ${activeTheme.primaryBlob.colorClass} [-webkit-mask-image:radial-gradient(closest-side,black_0%,rgba(0,0,0,0.45)_55%,rgba(0,0,0,0.15)_85%,transparent_100%)] [mask-image:radial-gradient(closest-side,black_0%,rgba(0,0,0,0.45)_55%,rgba(0,0,0,0.15)_85%,transparent_100%)]`}
            animate={
              prefersReducedMotion
                ? { x: 0, y: 0, scale: 1 }
                : {
                    x: [-110, 100, 125, -85, -110],
                    y: [-80, -95, 85, 95, -80],
                    scale: [0.92, 1.14, 1.0, 0.88, 0.92],
                  }
            }
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>

      {/* Secondary Blob (Smaller Ellipse Counterweight) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(480px,44vw)] h-[min(400px,46vh)]">
        <div
          className={`w-full h-full transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform ${activeTheme.secondaryBlob.transformClass}`}
        >
          <motion.div
            className={`w-full h-full rounded-full blur-3xl transition-colors duration-[1200ms] ease-out motion-reduce:transition-none ${activeTheme.secondaryBlob.colorClass} [-webkit-mask-image:radial-gradient(closest-side,black_0%,rgba(0,0,0,0.45)_55%,rgba(0,0,0,0.15)_85%,transparent_100%)] [mask-image:radial-gradient(closest-side,black_0%,rgba(0,0,0,0.45)_55%,rgba(0,0,0,0.15)_85%,transparent_100%)]`}
            animate={
              prefersReducedMotion
                ? { x: 0, y: 0, scale: 1 }
                : {
                    x: [120, -95, -125, 90, 120],
                    y: [85, 105, -80, -95, 85],
                    scale: [1.1, 0.88, 1.04, 1.16, 1.1],
                  }
            }
            transition={{
              duration: 17,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>
    </div>
  );
}