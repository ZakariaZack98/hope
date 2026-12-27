"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { useStage } from "@/components/SectionStage";
import { useSectionActive } from "@/components/SnapSection";

// মিশন ও গভর্নেন্স সেকশনের রিভিল অ্যানিমেশন প্রপস
interface MissionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}

// ভিউপোর্টে প্রবেশ ও স্ক্রল-স্ন্যাপ স্টেজ পরিবর্তনে GPU-বান্ধব entrance অ্যানিমেশন (reduced-motion সম্মান করে)
export default function MissionReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: MissionRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const stage = useStage();
  const isActive = useSectionActive();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === "left"
      ? { x: -24, y: 0 }
      : direction === "right"
        ? { x: 24, y: 0 }
        : direction === "none"
          ? { x: 0, y: 0 }
          : { x: 0, y: 20 };

  const shouldHideForStage =
    Boolean(stage?.isStage) && (!isActive || stage?.phase === "gap");

  return (
    <motion.div
      key={shouldHideForStage ? "idle" : "active"}
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={
        shouldHideForStage ? undefined : { opacity: 1, x: 0, y: 0 }
      }
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
