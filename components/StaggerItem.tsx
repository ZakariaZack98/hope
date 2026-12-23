"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { useStage } from "./SectionStage";
import { useSectionActive } from "./SnapSection";

export type StaggerPreset = "fadeUp" | "fadeDown" | "fadeScale" | "flipIn" | "fadeLeft" | "fadeRight" | "pop";

export interface StaggerItemProps {
  /** Entry sequence order (0, 1, 2...) */
  order?: number;
  /** Optional exit sequence order; defaults to `order` */
  exitOrder?: number;
  /** Animation preset (GPU-composited opacity & transform only) */
  preset?: StaggerPreset;
  className?: string;
  children: React.ReactNode;
}

const EASE_ENTER = [0.22, 1, 0.36, 1] as const;
const EASE_EXIT = [0.4, 0, 0.85, 0.25] as const;

const PRESET_STATES: Record<
  StaggerPreset,
  {
    hidden: Record<string, number>;
    enter: Record<string, number>;
    exit: Record<string, number>;
  }
> = {
  fadeUp: {
    hidden: { opacity: 0, y: 26 },
    enter: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -18 },
  },
  fadeDown: {
    hidden: { opacity: 0, y: -20 },
    enter: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 14 },
  },
  fadeScale: {
    hidden: { opacity: 0, scale: 0.94 },
    enter: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },
  flipIn: {
    hidden: { opacity: 0, rotateY: 78, scale: 0.92 },
    enter: { opacity: 1, rotateY: 0, scale: 1 },
    exit: { opacity: 0, rotateY: -58, scale: 0.94 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -50 },
    enter: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 50 },
    enter: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  },
  pop: {
    hidden: { opacity: 0, scale: 0.5 },
    enter: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.5 },
  },
};

/**
 * Staggered enter/exit leaf for elements inside a `<SnapSection>`.
 * - Desktop (>= 1024px): animates individually on enter & exit in sync with SectionStage.
 * - Mobile/tablet or prefers-reduced-motion: renders statically at full opacity.
 */
export default function StaggerItem({
  order = 0,
  exitOrder,
  preset = "fadeUp",
  className,
  children,
}: StaggerItemProps) {
  const stage = useStage();
  const isActive = useSectionActive();
  const prefersReducedMotion = useReducedMotion();

  if (!stage || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const states = PRESET_STATES[preset];
  const isSpring = preset === "pop";

  // Smartphone (< 768px): smooth one-time entrance so tall stacked cards stay readable.
  // Tablet (>= 768px) and Desktop (>= 1024px) both use the exact 3-beat stage below.
  if (!stage.isStage) {
    return (
      <motion.div
        initial={states.hidden}
        whileInView={states.enter}
        viewport={{ once: true, amount: 0.15 }}
        transition={
          isSpring
            ? {
                type: "spring" as const,
                damping: 12,
                stiffness: 150,
                delay: Math.min(order * 0.07, 0.28),
              }
            : {
                duration: preset === "flipIn" ? 0.68 : 0.55,
                delay: Math.min(order * 0.07, 0.28),
                ease: EASE_ENTER,
              }
        }
        style={
          preset === "flipIn"
            ? { transformPerspective: 1100, transformStyle: "preserve-3d" }
            : undefined
        }
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const isEntering = isActive && stage.phase === "enter";
  const isExiting = isActive && stage.phase === "exit";

  const targetState = isEntering
    ? states.enter
    : isExiting
      ? states.exit
      : states.hidden;

  const transition = isEntering
    ? isSpring
      ? {
          type: "spring" as const,
          damping: 12,
          stiffness: 150,
          delay: order * 0.14,
        }
      : {
          duration: preset === "flipIn" ? 0.9 : 0.78,
          delay: order * 0.14,
          ease: EASE_ENTER,
        }
    : isExiting
      ? {
          duration: 0.34,
          delay: (exitOrder ?? order) * 0.04,
          ease: EASE_EXIT,
        }
      : { duration: 0.01 };

  return (
    <motion.div
      initial={states.hidden}
      animate={targetState}
      transition={transition}
      style={
        preset === "flipIn"
          ? { transformPerspective: 1100, transformStyle: "preserve-3d" }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
