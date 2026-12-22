# Navbar Active Indicator Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a smooth, sliding active indicator bar under the active navigation option in the navbar using Framer Motion `layoutId`.

**Architecture:** Update `Navbar.tsx` to be a client component (or extract a client navigation list component) that consumes `useStage()` to track the active section (`programme`, `journey`, `safeguarding`, `fees-and-seats`), rendering a sliding underline indicator (`motion.div` with `layoutId`).

**Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Motion (`motion/react`).

**Spec:** `docs/superpowers/specs/2026-12-22-navbar-indicator-design.md`

## Global Constraints

- Stack: Next.js (App Router, TypeScript), Tailwind CSS, Motion (`motion/react`).
- Styling: Use Tailwind utility classes only. Indicator color: `#8E1245`.
- Accessibility: Semantic navigation, aria-current where appropriate.

## Review Focus

1. **Active Section Sync:** Does the navbar indicator correctly track sections when clicking anchor links or scrolling?
2. **Smooth Transition:** Does the indicator glide smoothly between nav items without disappearing?
3. **Responsive / Desktop only:** Appears correctly on desktop (`md:flex`), hidden on mobile.

---

### Task 1: Navbar Active Indicator Component

**Files:**
- Create: `components/NavbarNav.tsx` (client component for navbar links + sliding indicator)
- Modify: `components/Navbar.tsx`
- Test/Verify: `npm run build`

**Interfaces:**
- Consumes: `useStage()` (`components/SectionStage.tsx`), `motion/react`.
- Produces: Interactive nav links with sliding active indicator bar.

- [ ] **Step 1: Create `components/NavbarNav.tsx` with Framer Motion layoutId indicator**

```tsx
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useStage } from "./SectionStage";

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
  const stage = useStage();
  const activeId = stage?.activeId ?? "";

  return (
    <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-slate-600">
      {NAV_ITEMS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <Link
            key={item.id}
            href={item.href}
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
                  type: "spring",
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
```

- [ ] **Step 2: Update `components/Navbar.tsx` to use `NavbarNav`**

```tsx
import Link from "next/link";
import Button from "./ui/Button";
import NavbarNav from "./NavbarNav";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-slate-100/50 shadow-xs">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shadow-xs group-hover:scale-105 transition-transform">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v6m-3-3h6"
              />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            HOPE
          </span>
        </Link>

        {/* Navigation Links */}
        <NavbarNav />

        {/* Enroll CTA */}
        <div className="flex items-center gap-4">
          <Button href="#enroll" variant="primary" shape="pill" size="md">
            Enroll Now
          </Button>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 3: Run build verification**

Run: `node node_modules/next/dist/bin/next build`
Expected: SUCCESS with zero type or compile errors.

- [ ] **Step 4: Commit Task 1**

```bash
git add components/NavbarNav.tsx components/Navbar.tsx
git commit -m "add navbar active indicator with framer motion layoutId"
```
