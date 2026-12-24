"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface AboutRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Optional stagger delay in seconds (max 0.3s) */
  delay?: number;
  /** Set true only for above-the-fold hero elements so they animate on mount */
  immediate?: boolean;
}

export default function AboutReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: AboutRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.12 },
          })}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
