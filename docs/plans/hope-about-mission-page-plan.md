# HOPE — About Our Mission (`/about`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Build the dedicated **Learn More / About Our Mission** editorial page (`"Educate and refer, never diagnose."`) at `app/about/page.tsx` using a **single DOM tree**, Server Component architecture, Tailwind v3 utility classes, and GPU-only `motion/react` reveals inside a small client leaf.  
> **Stack:** Next.js `^16.5.3` (App Router), React `^19.3.1`, TypeScript `^7.0.2`, Tailwind CSS `^3.4.19` (use Tailwind v3 syntax only), `motion` `^15.0.3` (`motion/react`).  
> **Primary Reference Image:** Attached desktop editorial overview (`public/About_Our_Mission_Referrence.webp`).  
> **Hero Illustration Asset:** `public/about_mission_illustration.avif` (verified intrinsic `1344 × 756`, `67,276` bytes, AVIF/AV1, exact `16:9`).

> [!IMPORTANT]
> **Missing Source File Flag (`gemini-code-1798096866514.md`):** This markdown file was **not found** inside the repository during planning. Every item listed in the task brief and visible in the attached reference is mapped faithfully below. **Do not invent** unverified dates, venues, doctor names, registration URLs, fees, or helpline hours.

> [!NOTE]
> **Existing Repo Integration Facts (Verified):**
> - No `app/about/` or `app/mission/` route exists yet.
> - `components/Hero.tsx` line 235 currently links `Learn More` to `href="#programme"` (do **not** modify `Hero.tsx` in this task; flagged in §6 Decision Gate).
> - `components/Navbar.tsx` + `components/NavbarNav.tsx` render globally in `app/layout.tsx` with `h-14` (`56px`) and hash links (`#programme`, `#journey`, `#safeguarding`, `#fees-and-seats`). Do **not** refactor `Navbar.tsx` in this task.
> - `public/` contains **no PDF file** yet (`HOPE_AFF_12_Week_Curriculum.pdf` referenced in `Curriculum.tsx` does not exist on disk). Do **not** create a broken `<a href="...pdf">` link that returns `404`.
> - `components/ui/Button.tsx` and `components/ui/Pill.tsx` already exist and match the HOPE brand palette (`#8E1245`, `#FFF7FA`, `#EBC7D6`, `#2B1B24`). Reuse them directly.
> - `tailwind.config.js` maps `font-sans` → `--font-sans` (Plus Jakarta Sans) and `font-serif` → `--font-serif` (Playfair Display). **No custom color tokens** exist in `tailwind.config.js`; use exact hex arbitrary values matching the repo (`#8E1245`, `#6D1036`, `#2B1B24`, `#5C4B53`, `#EFE0E6`, `#F2E2E8`, `#FFF7FA`, `#FBEAF0`, `#FFF9FB`).

---

## 1. Required Reasoning & Calculations (Show Your Work First)

### 1.1 Content-to-Card Fidelity & Omission Audit

Every required item from the brief and attached reference is mapped into semantic page sections so nothing critical is lost in compression and **zero personal phone numbers or email addresses** appear in public UI copy.

| Source Item | Target Card / Block | Semantic HTML Element | Exact Public Copy / Inclusion Status |
| --- | --- | --- | --- |
| Eyebrow badge | Hero Split (left) | `Pill variant="badge"` | `HEALTH EDUCATION & EMPOWERMENT PROGRAMME` |
| Main headline | Hero Split (left) | `<h1>` (once per page) | `Educate and refer, never diagnose.` |
| Hero lead | Hero Split (left) | `<p>` | `HOPE by AFF is a structured health education course for adolescent girls in Classes 8–9, developed by the Asian Fertility Foundation (AFF) in Dhaka.` |
| `AFF Health Ambassador` illustration | Hero Split (right) | `next/image` inside `<figure>` | `/about_mission_illustration.avif` (`1344 × 756`, `priority`) |
| 4 Mission Goals | Card 1: **Our Mission & Goals** | `<h2>` + `<ul>` (2×2 grid) | 1. Explain body science & daily health · 2. Tell reliable health info from myths · 3. Perform basic first aid & call for help · 4. Support peers & refer to qualified care |
| Programme table specs (12 online + 4 offline, 16 weeks, 45 min/class, batch size 15, doctor-led, camp volunteering, certificate, **non-licence disclaimer**) | Card 2: **How the Programme Works** | `<h2>` + `<p>` subtitle + `<dl>` (5 metrics) + `<p>` disclaimer note | Subtitle: `12 Online Classes • 4 Hands-on Practicals • 1 Medical Camp Shift`. Metrics: `16 weeks total` (`1 class/week, 45 mins`), `Batch size 15 girls`, `Doctor-led`, `Free Medical Camp Volunteering`, `Health Ambassador Certificate`. Disclaimer line: `Educational programme only — completion does not grant a medical or nursing licence. Ambassadors educate and refer; they never diagnose or prescribe.` |
| All 12 Weekly Online Modules | Card 3: **12 Weekly Online Classes (45-min each)** | `<h2>` + `<ol>` (12 chips) | 1. Health Literacy & Ethics · 2. Growth, Puberty & Hormones · 3. Metabolic Health & Cancer Awareness · 4. Digital Wellness & Body Image · 5. Menstrual Health · 6. Nutrition & Micronutrients · 7. Stress, Sleep & Resilience · 8. Relationships & Boundaries · 9. Bones, Activity & Posture · 10. Hygiene, Infections & Vaccines · 11. Emergency First Aid · 12. Becoming a Health Ambassador |
| Session timing breakdown (`5m / 20m / 10m / 7m / 3m`) | Card 3 header strip | `<dl aria-label="45-minute class timing breakdown">` | `5m` Recap · `20m` Doctor Lesson · `10m` Group Activity · `7m` Q&A · `3m` Wrap-up (`5+20+10+7+3 = 45m` exact) |
| All 4 Hands-On Practicals + **no finger-pricking / observation-only rule** | Paired Row A — Left Card: **4 Hands-On Practicals** | `<h2>` + `<ol>` | `P1: Basic First Aid` — Cuts, burns, snakebite response · `P2: CPR & Emergency Response` — 999 call, chest compressions, recovery position · `P3: Blood Pressure Measurement` — Digital monitors, no self-diagnosis · `P4: Blood Glucose Screening Awareness` — Observation only, no finger-pricking, sharps safety |
| Camp volunteering rules & Certification thresholds (`10/12`, `4/4`, `1+ camp`, `60%`) | Paired Row A — Right Card: **Medical Camp Volunteering & Certification** | `<h2>` + `<ul>` | Compulsory supervised volunteer shift at AFF free medical camp · Non-clinical tasks only: registering visitors, guiding queues, handwashing demos · Strict rule: Never diagnose, prescribe, or handle blood/needles · Health Ambassador Certificate requires **10/12** online attendance, **4/4** practicals, **1+** camp shift, and **60%+** on the final quiz |
| Safeguarding & helplines (`999`, `109`, `1098`) | Paired Row B — Left Card: **Safeguarding & Child Protection** | `<h2>` + `<ul>` + helpline row of `<a href="tel:...">` | Parent/guardian consent + student agreement required · Zero recorded classes without consent · Dedicated female focal person · Public national helplines only: `999` (Emergency), `109` (Women & Children), `1098` (Child Helpline). **No personal phone numbers or emails.** |
| Gynaecologist consultation terms & caveats | Paired Row B — Right Card: **Gynaecologist Support** | `<h2>` + `<ul>` | Free consultation during course for enrolled students · Free lifetime consultation for certified Health Ambassadors (AFF supported) · Guardian consent applies for minors; scheduling and terms follow AFF policy. Educational/advisory support only — **not an emergency service** (call `999` for urgent care). |
| Bottom CTA + Pre-launch confirmation note | Bottom CTA Card | `<h2>` + dual actions + `<p>` note | Primary: `Explore Registration & Batches →` (`href="/#fees-and-seats"`). Secondary: `Download Programme Guide (PDF)` (inert disabled button with helper note until PDF exists in `public/`). Note: `Developed by Asian Fertility Foundation (AFF), Dhaka • Pre-launch educational initiative. Dates, venues, and cohort details are subject to confirmation prior to launch.` |

**Privacy Check:** Zero personal phone numbers, zero WhatsApp numbers, zero email addresses in `app/about/page.tsx` or `components/about/aboutData.ts`. Only official Bangladesh public shortcodes (`999`, `109`, `1098`).

---

### 1.2 Asset & Image Integration Contract

Verified file via `sharp`: `public/about_mission_illustration.avif` → **`1344 × 756`** (`16:9`, `67,276` bytes, AVIF/AV1, no alpha).

Exact `next/image` props (intrinsic mode, inside a rounded frame container):

```tsx
<Image
  src="/about_mission_illustration.avif"
  alt="Three schoolgirls in uniform carrying HOPE books and a first-aid kit beside a smiling female doctor under an AFF Health Ambassador banner"
  width={1344}
  height={756}
  sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) min(720px, calc(100vw - 48px)), min(580px, 46vw)"
  priority
  className="block w-full h-auto aspect-[16/9] object-cover object-top"
/>
```

#### Scaling & Clipping Verification (`390×844`, `768×1024`, `1280×800`)

| Viewport | Container Inner Width | Rendered Image Size | Scale vs `1344×756` | 2× DPR Check (`w×2 <= 1344`) | Clipping Risk |
| --- | --- | --- | --- | --- | --- |
| `390×844` (Mobile) | `390 - 32 = 358px` | `358 × 201px` | `0.27×` (downscaled) | `716 ≤ 1344` (Crisp) | None (`aspect-[16/9]` exact match, `object-top` protects pennant & heads) |
| `768×1024` (Tablet) | `768 - 48 = 720px` | `720 × 405px` | `0.54×` (downscaled) | `1440 ≈ 1344` (1.07× minor) | None (banner, 3 girls, first-aid kit, doctor all visible) |
| `1280×800` (Desktop) | `1280 - 64 = 1216px` (`lg:grid-cols-[1.02fr_1fr]`, gap `40px` → right col `~582px`) | `582 × 327px` | `0.43×` (downscaled) | `1164 ≤ 1344` (Crisp) | None |

**Above-the-fold Hero Height at `1280×800`:** `pt-24` (`96px`, clears `56px` fixed navbar with `40px` margin) + `327px` image + `pb-10` (`40px`) ≈ **`463px`** — leaving **`~337px`** so the top half of **Our Mission & Goals** sits visibly above the fold.

---

### 1.3 12-Class Grid & Timing Strip Math

Outer page container: `max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8`

#### 12-Class `<ol>` Grid Width Budget (Longest label: `"Metabolic Health & Cancer Awareness"`, 35 chars)

At `13px`–`13.5px` Plus Jakarta Sans Medium, 35 chars ≈ **`232px`–`242px`** average width. Fixed chrome inside each chip: `px-3.5` (`28px`) + emoji icon `w-5` (`20px`) + `gap-2.5` (`10px`) + `border` (`2px`) = **`60px`**.

| Breakpoint | Card Inner Width | Grid Class | Chip Width | Text Width (`chip - 60px`) | Expected Wrap / Height |
| --- | --- | --- | --- | --- | --- |
| `390px` (`base`) | `358 - 40 = 318px` | `grid-cols-1 gap-2.5` | `318px` | `258px` | **1 line** for all 12 chips (`min-h-[48px]`, `text-[13.5px]`) |
| `768px` (`sm`/`md`) | `720 - 48 = 672px` | `sm:grid-cols-2 sm:gap-3` | `330px` | `270px` | **1 line** for all 12 chips (6 rows × 2 cols, `min-h-[48px]`, `text-[13.5px]`) |
| `1024px` (`lg`) | `960 - 56 = 904px` | `lg:grid-cols-3` | `293px` | `233px` | **1 line** for 11 chips, clean 2-line max for #3 (4 rows × 3 cols, `text-[13px]`) |
| `1280px` (`xl`) | `1216 - 56 = 1160px` | `xl:grid-cols-4` | `281px` | `221px` | Matches **3 rows × 4 cols** reference; #3 wraps softly to 2 lines, all chips share `min-h-[52px]` with `items-center` |

**Legibility floor check:** Every chip uses `text-[13.5px] lg:text-[13px]` (never below `13px` at any breakpoint).

#### Timing Strip (`5m / 20m / 10m / 7m / 3m` = `45m`) Alignment Math

| Breakpoint | Container Width | Layout Class | Cell Width | Alignment |
| --- | --- | --- | --- | --- |
| `390px` (`base`) | `318px` | `grid grid-cols-2 gap-2` (5th item `col-span-2` or clean `flex flex-wrap gap-2`) | `~155px` (or auto pill width) | Use `flex flex-wrap gap-2` so all 5 pills flow naturally with `text-[13px]` text — **never** `grid-cols-5` on `<sm` (`63px` would crush `"Group Activity"`). |
| `768px` (`sm`/`md`) | `672px` | `sm:grid sm:grid-cols-5 sm:gap-0 sm:divide-x sm:divide-[#EFE0E6]` | `~134px` | Centered single-line labels (`Recap`, `Doctor Lesson`, `Group Activity`, `Q&A`, `Wrap-up`) with zero collision. |
| `1280px` (`xl`) | Right side of Card 3 header (`flex-row justify-between`) | `sm:inline-grid sm:grid-cols-5 lg:shrink-0` | `~96px–112px` (`px-3 py-2`) | Exact top-right horizontal timing pill strip from reference (`~520px` total width, leaving `616px` for heading). |

---

### 1.4 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Stacking Context Trigger | Notes |
| --- | --- | --- | --- |
| Page background wrapper (`<main>`) | `relative z-0` | `bg-[radial-gradient(...)]` | Uses `overflow-x-clip` (**never** `overflow-hidden`) so card shadows and focus rings are never clipped. |
| Elevated white/blush cards (`<section>` cards) | `relative z-10` | `AboutReveal` (`motion.div` `transform`) | Animations strictly use `transform` (`y`) and `opacity`. No `overflow-hidden` on cards. |
| Hero illustration frame (`<figure>`) | `relative z-10` | `overflow-hidden` **only** on inner `<figure>` border radius wrapper | Safely clips image corners without affecting sibling focus rings or cards. |
| Focus rings (`focus-visible:ring-2`) | `focus-visible:relative focus-visible:z-20` | Focus state on links/buttons/helplines | Guarantees outline rings always render cleanly above adjacent grid siblings. |
| Global fixed `<header>` (`components/Navbar.tsx`) | `z-50` | `fixed top-0 z-50 backdrop-blur-md` | Already managed by `NavbarShell.tsx`. Top padding `pt-24` (`96px`) clears `h-14` (`56px`) header by `40px`. |

**Unintended Stacking Context Flag:** `AboutReveal` applies `transform` and `opacity` during mount/in-view animation, creating a local stacking context. Because it wraps **individual cards or hero columns** (never the fixed header or cross-card focus overlays), zero stacking conflicts occur. Do **not** add `transform`, `filter`, or `backdrop-blur` to `<main>`.

---

### 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg` / `xl`)

| Block | `base` (`< 768px`) | `md` (`768px – 1023px`) | `lg` (`1024px – 1279px`) | `xl` (`≥ 1280px`) |
| --- | --- | --- | --- | --- |
| `<main>` padding | `pt-20 pb-14 px-4` | `sm:px-6 md:pt-24 md:pb-16` | `lg:px-8 lg:pt-24 lg:pb-20` | unchanged |
| Hero split grid | `grid-cols-1 gap-7` | `md:gap-8` | `lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-10` | `xl:gap-12` |
| Hero `<h1>` | `text-[34px] leading-[1.08]` | `sm:text-[42px] md:text-[48px]` | `lg:text-[52px] leading-[1.06]` | `xl:text-[56px]` |
| Card 1 (Mission & Goals) | `grid-cols-1 gap-6 p-5` | `sm:p-6` | `lg:grid-cols-[0.9fr_1.35fr] lg:items-center lg:gap-8 lg:p-7` | `xl:gap-10 xl:p-8` |
| 4 Goal sub-cards | `grid-cols-1 gap-3` | `sm:grid-cols-2` | unchanged (2×2) | unchanged (2×2) |
| Card 2 metrics `<dl>` | `grid-cols-2 gap-4` (5th `col-span-2`) | `sm:grid-cols-3` | `lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-[#EFE0E6]` | unchanged |
| Card 3 header | `flex-col gap-4` | `flex-col gap-4` | `lg:flex-row lg:items-center lg:justify-between` | unchanged |
| 12-module `<ol>` | `grid-cols-1 gap-2.5` | `sm:grid-cols-2 sm:gap-3` | `lg:grid-cols-3` | `xl:grid-cols-4` |
| Paired Row A (Practicals + Camp) | `grid-cols-1 gap-5` | `md:gap-6` | `lg:grid-cols-2` | unchanged |
| Paired Row B (Safeguarding + Gynae) | `grid-cols-1 gap-5` | `md:gap-6` | `lg:grid-cols-2` | unchanged |
| Bottom CTA buttons | `flex-col items-stretch gap-3` | `sm:flex-row sm:items-center sm:justify-center` | unchanged | unchanged |

---

## 2. Exact Files & Component Contracts

Create these **3 new files only**. Do not edit any other file.

1. **`components/about/aboutData.ts`** — Pure TypeScript data module (no `"use client"`, no React imports beyond string/type).
2. **`components/about/AboutReveal.tsx`** — Tiny `"use client"` leaf using `motion/react` (`opacity`, `y` only) and `useReducedMotion()`.
3. **`app/about/page.tsx`** — Next.js App Router **Server Component** rendering the entire page semantically from `aboutData.ts`.

### 2.1 `components/about/aboutData.ts` Exports

```ts
export interface MissionGoal {
  id: string;
  label: string;
  icon: "stethoscope" | "lightbulb" | "bandage" | "handshake";
}

export interface ProgrammeMetric {
  id: string;
  label: string;
  detail?: string;
  icon: "calendar" | "users" | "doctor" | "kit" | "certificate";
}

export interface TimingSegment {
  minutes: string;
  label: string;
}

export interface CurriculumModule {
  number: number;
  title: string;
  icon: string;
}

export interface PracticalItem {
  code: string;
  title: string;
  summary: string;
  icon: "bandage" | "cpr" | "bp" | "glucose";
}

export interface HelplineItem {
  number: string;
  label: string;
}

export const MISSION_GOALS: MissionGoal[] = [
  { id: "science", label: "Explain body science & daily health", icon: "stethoscope" },
  { id: "myths", label: "Tell reliable health info from myths", icon: "lightbulb" },
  { id: "first-aid", label: "Perform basic first aid & call for help", icon: "bandage" },
  { id: "refer", label: "Support peers & refer to qualified care", icon: "handshake" },
];

export const PROGRAMME_METRICS: ProgrammeMetric[] = [
  { id: "duration", label: "16 weeks total", detail: "1 class/week, 45 mins", icon: "calendar" },
  { id: "batch", label: "Batch size 15 girls", icon: "users" },
  { id: "doctor", label: "Doctor-led", icon: "doctor" },
  { id: "camp", label: "Free Medical Camp Volunteering", icon: "kit" },
  { id: "certificate", label: "Health Ambassador Certificate", icon: "certificate" },
];

export const TIMING_SEGMENTS: TimingSegment[] = [
  { minutes: "5m", label: "Recap" },
  { minutes: "20m", label: "Doctor Lesson" },
  { minutes: "10m", label: "Group Activity" },
  { minutes: "7m", label: "Q&A" },
  { minutes: "3m", label: "Wrap-up" },
];

export const ONLINE_MODULES: CurriculumModule[] = [
  { number: 1, title: "Health Literacy & Ethics", icon: "📖" },
  { number: 2, title: "Growth, Puberty & Hormones", icon: "🌱" },
  { number: 3, title: "Metabolic Health & Cancer Awareness", icon: "🎗️" },
  { number: 4, title: "Digital Wellness & Body Image", icon: "💡" },
  { number: 5, title: "Menstrual Health", icon: "🩸" },
  { number: 6, title: "Nutrition & Micronutrients", icon: "🥗" },
  { number: 7, title: "Stress, Sleep & Resilience", icon: "😊" },
  { number: 8, title: "Relationships & Boundaries", icon: "🤝" },
  { number: 9, title: "Bones, Activity & Posture", icon: "🦴" },
  { number: 10, title: "Hygiene, Infections & Vaccines", icon: "🧼" },
  { number: 11, title: "Emergency First Aid", icon: "🧰" },
  { number: 12, title: "Becoming a Health Ambassador", icon: "🏅" },
];

export const PRACTICALS: PracticalItem[] = [
  {
    code: "P1",
    title: "Basic First Aid",
    summary: "Cuts, burns, snakebite response",
    icon: "bandage",
  },
  {
    code: "P2",
    title: "CPR & Emergency Response",
    summary: "999 call, chest compressions, recovery position",
    icon: "cpr",
  },
  {
    code: "P3",
    title: "Blood Pressure Measurement",
    summary: "Digital monitors, no self-diagnosis",
    icon: "bp",
  },
  {
    code: "P4",
    title: "Blood Glucose Screening Awareness",
    summary: "Observation only — no finger-pricking, sharps safety",
    icon: "glucose",
  },
];

export const CAMP_AND_CERTIFICATION_POINTS: string[] = [
  "Compulsory supervised volunteer shift at AFF free medical camp",
  "Non-clinical tasks only: registering visitors, guiding queues, handwashing demos",
  "Strict rule: Never diagnose, prescribe, or handle blood or needles",
  "Health Ambassador Certificate: requires 10/12 online attendance, 4/4 practicals, 1+ camp shift, and 60%+ on final quiz",
];

export const SAFEGUARDING_POINTS: string[] = [
  "Parent/guardian consent and student agreement required before enrolment",
  "Zero recorded classes without explicit written consent",
  "Dedicated female focal person assigned to every batch",
];

export const PUBLIC_HELPLINES: HelplineItem[] = [
  { number: "999", label: "Emergency" },
  { number: "109", label: "Women & Children" },
  { number: "1098", label: "Child Helpline" },
];

export const GYNAECOLOGIST_SUPPORT_POINTS: string[] = [
  "Free consultation during the course for enrolled students (with guardian consent)",
  "Free lifetime consultation for certified Health Ambassadors (AFF supported)",
  "Scheduling and terms follow AFF policy; advisory support only — not an emergency service (call 999 for urgent care)",
];
```

### 2.2 `components/about/AboutReveal.tsx` Contract

```tsx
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
```

### 2.3 Copy-Pasteable Tailwind Class Strings (`app/about/page.tsx`)

- **Metadata export:**
  - `title: "About Our Mission | HOPE — AFF Health Ambassador Programme"`
  - `description: "Educate and refer, never diagnose. Learn how the 16-week HOPE by AFF programme equips adolescent girls in Classes 8–9 in Dhaka with health literacy, safe practicals, and safeguarding."`
- **Page `<main>` wrapper:**
  `relative z-0 min-h-screen overflow-x-clip bg-[radial-gradient(ellipse_at_50%_0%,#FBE4EE_0%,#FDF3F7_38%,#FFF9FB_100%)] text-[#2B1B24]`
- **Inner centered container:**
  `mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-20 pb-14 md:pt-24 md:pb-16 lg:pb-20 space-y-5 md:space-y-6`
- **Shared editorial card surface:**
  `relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/90 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.12)]`
- **Hero grid:**
  `grid grid-cols-1 gap-7 md:gap-8 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-10 xl:gap-12 pt-4 pb-2`
- **Hero `<h1>`:**
  `mt-4 font-serif text-[34px] sm:text-[42px] md:text-[48px] lg:text-[52px] xl:text-[56px] font-bold leading-[1.08] lg:leading-[1.06] tracking-[-0.02em] text-[#6D1036]`
- **Hero lead `<p>`:**
  `mt-4 max-w-[50ch] text-[15px] sm:text-[16px] leading-[1.6] text-[#4E3D45]`
- **Hero illustration `<figure>`:**
  `relative z-10 overflow-hidden rounded-[22px] border-2 border-white bg-[#FCEEF3] shadow-[0_18px_46px_-14px_rgba(142,18,69,0.18)]`
- **Card 1 layout:**
  `grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.35fr] lg:items-center lg:gap-8 xl:gap-10`
- **Goal sub-card (`<li>`):**
  `flex items-center gap-3 rounded-[14px] border border-[#F0DCE4] bg-[#FFFBFC] px-4 py-3.5 min-h-[56px] text-[13.5px] sm:text-[14px] font-semibold leading-[1.35] text-[#2B1B24]`
- **Card 2 metrics `<dl>`:**
  `mt-5 pt-5 border-t border-[#EFE0E6] grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-[#EFE0E6]`
- **Card 2 metric item:**
  `flex flex-col items-center text-center px-2 lg:px-4` (5th item gets `col-span-2 sm:col-span-1`)
- **Card 3 header row:**
  `flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between`
- **Card 3 timing `<dl>`:**
  `flex flex-wrap gap-2 sm:grid sm:grid-cols-5 sm:gap-0 sm:divide-x sm:divide-[#EFE0E6] rounded-xl border border-[#EFE0E6] bg-[#FFF8FA] p-2 sm:p-0 lg:shrink-0`
- **Card 3 timing item:**
  `flex flex-col items-center justify-center text-center rounded-lg bg-white sm:bg-transparent px-3 py-1.5 sm:px-3 sm:py-2 min-w-[78px] sm:min-w-0`
  - `<dt>`: `text-[13px] font-bold leading-tight text-[#6D1036]`
  - `<dd>`: `text-[13px] font-medium leading-tight text-[#5C4B53] mt-0.5 whitespace-nowrap`
- **12-module `<ol>`:**
  `mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4`
- **Module chip (`<li>`):**
  `flex items-center gap-2.5 min-h-[48px] xl:min-h-[52px] rounded-[12px] border border-[#F0DCE4] bg-[#FFFBFC] px-3.5 py-2.5 text-[13.5px] lg:text-[13px] font-medium leading-[1.3] text-[#2B1B24]`
- **Paired row grids (Row A & Row B):**
  `grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-2`
- **Helpline `<a href="tel:...">` pill:**
  `inline-flex items-center gap-1.5 min-h-[48px] rounded-full border border-[#EBC7D6] bg-[#FFF5F8] px-4 py-2 text-[13.5px] font-semibold text-[#6D1036] hover:bg-[#FCE8EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8E1245] focus-visible:ring-offset-2 focus-visible:relative focus-visible:z-20 transition-colors`
- **Bottom CTA card:**
  `relative z-10 rounded-[20px] border border-[#EBC7D6] bg-[#FDF1F5] px-5 py-8 sm:px-8 sm:py-9 text-center shadow-[0_10px_30px_-14px_rgba(142,18,69,0.10)]`
- **CTA buttons:**
  - Primary: `<Button href="/#fees-and-seats" variant="primary" shape="rounded" size="md" className="min-h-[48px] px-6 justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8E1245] focus-visible:ring-offset-2">` → `Explore Registration & Batches →`
  - Secondary (no PDF yet): `<Button type="button" disabled variant="outline-burgundy" shape="rounded" size="md" className="min-h-[48px] px-6 justify-center" title="Programme Guide PDF will be enabled prior to cohort launch">` → `Download Programme Guide (PDF)`

---

## 3. Explicit Forbidden List

Flash worker **MUST NOT**:

1. **Do NOT** edit `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `components/Hero.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/NavbarShell.tsx`, or `components/Footer.tsx`.
2. **Do NOT** duplicate mobile/tablet/desktop DOM trees (`hidden md:block` duplicate sections are forbidden).
3. **Do NOT** put `overflow-hidden` on `<main>` or any card ancestor (use `overflow-x-clip` on `<main>`; `overflow-hidden` is allowed **only** on the hero `<figure>` image frame).
4. **Do NOT** shrink any body, table, timing pill, bullet, or 12-module chip below `13px` on `<md` (or anywhere).
5. **Do NOT** add any personal phone number, WhatsApp number, or email address to public UI copy.
6. **Do NOT** invent pre-launch dates, cohort venues, doctor names, registration form URLs, or claim the programme grants a medical licence.
7. **Do NOT** wire `Download Programme Guide (PDF)` to a non-existent `.pdf` path in `public/` (`404` link forbidden).
8. **Do NOT** install any new npm package or icon library (use crisp inline SVGs `aria-hidden="true"` matching the existing repo style).
9. **Do NOT** use Tailwind v4 syntax or add custom theme tokens to `tailwind.config.js`.
10. **Do NOT** animate layout properties (`width`, `height`, `top`, `left`, `margin`) in `motion/react` — only `transform` (`y`) and `opacity`.

---

## 4. Execution Micro-Tasks (Max 5)

### Task 1: Create `components/about/aboutData.ts`
- Write all typed constants from §2.1 verbatim with brief section comments.
- Double-check zero personal phone/email strings and exact counts (`4` goals, `5` metrics, `5` timing segments summing to `45m`, `12` online modules, `4` practicals, `3` public helplines: `999`, `109`, `1098`).
- **Verify:** `npx tsc --noEmit` passes with exit code `0`.

### Task 2: Create `components/about/AboutReveal.tsx`
- Write the `"use client"` GPU-only reveal leaf from §2.2 verbatim.
- Ensure `useReducedMotion()` short-circuits cleanly to a static `<div>`.
- **Verify:** `npx tsc --noEmit` passes with exit code `0`.

### Task 3: Create `app/about/page.tsx`
- Build as a pure Server Component (no `"use client"` directive).
- Import `Image` (`next/image`), `Button` (`@/components/ui/Button`), `Pill` (`@/components/ui/Pill`), `AboutReveal`, and data from `components/about/aboutData.ts`.
- Apply exact Tailwind strings from §2.3, exact `next/image` props from §1.2, and strict semantic HTML (`<main>`, single `<h1>`, `<h2>` per card, `<dl>`, `<ol>`, `<ul>`, `<figure>`, `tel:` links for `999`, `109`, `1098`).
- Add concise inline SVG icons (`aria-hidden="true"`) for the 4 goals, 5 programme metrics, and 4 practicals.
- Include the pre-launch confirmation note and non-licence disclaimer verbatim.
- **Verify:** `npx tsc --noEmit` passes with exit code `0`.

### Task 4: Production Build & Static Check
- Run `npm run build` and confirm `/about` compiles cleanly as a static route with zero TypeScript, ESLint, or Next.js warnings/errors.
- **Verify:** `npm run build` exits `0` and lists `○ /about` (or static prerendered equivalent) in the route summary.

### Task 5: Visual & Overflow Verification Across 3 Viewports
- Check `/about` in browser at:
  1. **`390×844` (Mobile):** single-column cards, timing strip wraps cleanly at `13px`, all 12 chips `>= 13.5px` and `>= 48px` tall, `999`/`109`/`1098` pills `>= 48px` tall, hero image crisp with banner/faces visible.
  2. **`768×1024` (Tablet):** 2-column goals & 12-module grid, 5-column timing strip aligned with zero label collisions, clean 3+2 metric row.
  3. **`1280×800` (Desktop):** split hero with `AFF Health Ambassador` illustration, top of **Our Mission & Goals** peeking above fold, 3×4 module grid matching reference, paired Row A & Row B balanced, bottom CTA crisp.
- **Verify:** At all 3 viewports, `document.documentElement.scrollWidth <= document.documentElement.clientWidth` (zero horizontal overflow), zero broken images, zero console errors.

---

## 5. Worker Handoff Block (Decision Gate)

**Stop and report a 3-line diff proposal instead of guessing** if any of the following conflicts arise during execution:
1. `public/about_mission_illustration.avif` is missing, unreadable, or fails Next.js image optimization.
2. You need to modify `components/Hero.tsx` (`Learn More` → `/about`), `components/NavbarNav.tsx` (add `About Our Mission` link), or `app/layout.tsx` (fix global route nav) — those are **out of scope** for this plan unless explicitly approved.
3. A final `Programme Guide (PDF)` file is provided in `public/` and needs its exact filename wired to the secondary CTA button.

**3-Line Diff Proposal Format (use only if blocked):**
- `Conflict:` `<exact file path or asset mismatch>`
- `Proposed change:` `<minimal 1-line edit>`
- `Impact:` `<routes/components affected>`
