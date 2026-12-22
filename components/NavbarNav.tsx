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
  { id: "journey", label: "12-Week Journey", href: "#journey" },
  { id: "safeguarding", label: "Safeguarding", href: "#safeguarding" },
  { id: "fees-and-seats", label: "Fees & Seats", href: "#fees-and-seats" },
];

export default function NavbarNav() {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const updateActiveFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash) {
        setActiveId(hash);
      }
    };

    updateActiveFromHash();
    window.addEventListener("hashchange", updateActiveFromHash);

    // Also support mobile scroll observer
    const handleScroll = () => {
      if (window.innerWidth >= 1024) return;
      const scrollPosition = window.scrollY + 150;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveId(item.id);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("hashchange", updateActiveFromHash);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-slate-600">
      {NAV_ITEMS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => setActiveId(item.id)}
            className={`relative py-1 transition-colors ${
              isActive ? "text-slate-900 font-semibold" : "hover:text-slate-900"
            }`}
          >
            <span>{item.label}</span>
            {isActive && (
              <motion.div
                layoutId="navbar-active-indicator"
                className="absolute bottom-0 left-1/4 w-1/2 h-[2.5px] bg-[#8E1245] rounded-full"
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
