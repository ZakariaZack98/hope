"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { useStage } from "./SectionStage";
import { useSectionActive } from "./SnapSection";

export interface FloatingAccentProps {
  delay?: number;
  floatDuration?: number;
  floatY?: number;
  floatRotate?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Decorative accent wrapper that pops in when its section enters,
 * then gently floats at a customizable pace. Exits cleanly with the section.
 */
export default function FloatingAccent({
  delay = 0.25,
  floatDuration = 5.5,
  floatY = 10,
  floatRotate = 3,
  className,
  children,
}: FloatingAccentProps) {
  const stage = useStage();
  const isActive = useSectionActive();
  const prefersReducedMotion = useReducedMotion();

  if (!stage || !stage.isDesktop || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const isEntering = isActive && stage.phase === "enter";
  const isExiting = isActive && stage.phase === "exit";

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={
        isEntering
          ? { opacity: 1, scale: 1 }
          : isExiting
            ? { opacity: 0, scale: 0.5 }
            : { opacity: 0, scale: 0.4 }
      }
      transition={
        isEntering
          ? {
              duration: 0.72,
              delay,
              ease: [0.34, 1.56, 0.64, 1],
            }
          : isExiting
            ? { duration: 0.28, ease: [0.4, 0, 0.85, 0.25] }
            : { duration: 0.01 }
      }
    >
      <motion.div
        animate={
          isEntering
            ? {
                y: [-floatY, floatY, -floatY],
                rotate: [-floatRotate, floatRotate, -floatRotate],
              }
            : { y: 0, rotate: 0 }
        }
        transition={{
          duration: floatDuration,
          delay: delay + 0.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
