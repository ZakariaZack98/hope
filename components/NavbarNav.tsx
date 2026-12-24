"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "programme", label: "Programme", href: "#programme" },
  { id: "journey", label: "16-Week Journey", href: "#journey" },
  { id: "safeguarding", label: "Safeguarding", href: "#safeguarding" },
  { id: "fees-and-seats", label: "Fees & Seats", href: "#fees-and-seats" },
];

export default function NavbarNav() {
  const [activeId, setActiveId] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && NAV_ITEMS.some((item) => item.id === hash)) {
        return hash;
      }
    }
    return NAV_ITEMS[0].id;
  });

  useEffect(() => {
    const updateActive = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && NAV_ITEMS.some((item) => item.id === hash)) {
        setActiveId(hash);
        return;
      }

      // Check which section is currently in viewport
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveId(item.id);
            return;
          }
        }
      }
    };

    updateActive();

    const handleStageChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && NAV_ITEMS.some((item) => item.id === detail)) {
        setActiveId(detail);
      } else {
        updateActive();
      }
    };

    window.addEventListener("hashchange", updateActive);
    window.addEventListener("popstate", updateActive);
    window.addEventListener("stagechange", handleStageChange);
    window.addEventListener("scroll", updateActive, { passive: true });

    return () => {
      window.removeEventListener("hashchange", updateActive);
      window.removeEventListener("popstate", updateActive);
      window.removeEventListener("stagechange", handleStageChange);
      window.removeEventListener("scroll", updateActive);
    };
  }, []);

  return (
    <nav className="navbar-nav-links hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-slate-600 transition-colors duration-300">
      {NAV_ITEMS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <Link
            key={item.id}
            href={item.href}
            data-active={isActive ? "true" : undefined}
            onClick={() => setActiveId(item.id)}
            className={`relative py-1 transition-colors ${
              isActive ? "text-slate-900 font-semibold" : "hover:text-slate-900"
            }`}
          >
            <span>{item.label}</span>
            {isActive && (
              <motion.div
                layoutId="navbar-active-indicator"
                className="navbar-nav-indicator absolute -bottom-[3px] left-0 w-full h-[2.5px] bg-[#8E1245] rounded-full transition-colors duration-300"
                transition={{
                  type: "spring" as const,
                  stiffness: 380,
                  damping: 30,
                }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
