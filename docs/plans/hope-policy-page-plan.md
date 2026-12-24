# HOPE — Policy, Safeguarding & Governance (`/policy`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Build the dedicated **Programme Policy, Safeguarding & Governance** page (`"Protecting every girl, guiding every step."`) at `app/policy/page.tsx` using a **single DOM tree**, Server Component architecture, Tailwind v3 utility classes, inline SVG icons (`aria-hidden="true"`), and GPU-only `motion/react` reveals inside a tiny client leaf.  
> **Stack:** Next.js `^16.5.3` (App Router), React `^19.3.1`, TypeScript `^7.0.2`, Tailwind CSS `^3.4.19` (use Tailwind v3 syntax only), `motion` `^15.0.3` (`motion/react`).  
> **Source of Truth:** `docs/source_of_truth/policy-page-content.md`  
> **Hero Illustration Asset:** `public/policy-heading-illustration.avif` (verified `1344 × 756`, `58,583` bytes, AVIF/AV1, `16:9`, no alpha).  
> **Spot Illustration Asset (Card 1):** `public/policy-illustration-2.png` (verified `393 × 381`, `176,875` bytes, PNG, near-square `1.03:1`, `hasAlpha: true`).

> [!IMPORTANT]
> **Verified Repo Facts (Read Before Coding):**
> - No `app/policy/` or `app/safeguarding/` route exists yet.
> - Prompt mentioned `2xjpgxe4bd0e.jpg`, which is **not** in `public/`; the actual hero illustration on disk is **`/policy-heading-illustration.avif`**.
> - `components/NavbarShell.tsx` already renders a solid opaque blush navbar (`bg-[#FBE4EE]`) with `data-theme="light"` on all non-homepage routes (`pathname !== "/"`). Do **not** modify `NavbarShell.tsx`, `Navbar.tsx`, or `NavbarNav.tsx`.
> - **No `lucide-react` installed:** Use crisp inline line `<svg>` icons (`aria-hidden="true"`, `strokeWidth="1.75"`). Do **not** install any packages.
> - **No Policy PDF in `public/`:** Render `Download Policy Guide (PDF)` as a **disabled inert button** (no broken `404` `href`).
> - **Strip citation markers:** Never render `[cite: 1, 2]` anywhere in public UI copy.

---

## 1. Required Reasoning & Calculations (Show Your Work First)

### 1.1 Content-to-Card Fidelity & Legal Boundary Audit

Every clause from `docs/source_of_truth/policy-page-content.md` is mapped below with **zero omitted safety boundaries**, **zero softened legal rules**, **zero personal phone numbers**, and **zero email addresses**.

| Source Section (`policy-page-content.md`) | Target Card / Block | Semantic HTML | Exact Legal / Safety Details Preserved |
| --- | --- | --- | --- |
| Header & Guiding Rule | Hero Split (left) | `<Pill>` + `<h1>` + `<p>` + `<ul>` | Eyebrow: `OFFICIAL PROGRAMME POLICY & GOVERNANCE` · `<h1>`: `Protecting every girl, guiding every step.` · Lead: `HOPE by AFF Policy, Safeguarding & Governance Framework. Prepared by the Asian Fertility Foundation (AFF), Dhaka. Core rule: Educate and refer, never diagnose.` · 3 pills: `Dual Consent Required`, `Strict Non-Clinical Scope`, `Child Protection Audited` |
| Hero signing desk illustration | Hero Split (right) | `<figure>` + `next/image` | `/policy-heading-illustration.avif` (`1344 × 756`, `priority`) |
| **1. Enrolment, Consent & Eligibility** | Card 1 (Paired Row A — Left) | `<h2>` + spot `<Image>` + `<ul>` | Target: adolescent girls in Classes 8–9 (direct family enrolment for pilot; school partnerships later phase). Dual consent: written parent/guardian consent + student's own agreement/assent. Separate & specific consents: camp volunteering, travel/transport arrangements, under-18 gynaecologist consultations, peer BP practice, and any photography/recording. Make-up policy: missed requirements completed with a later batch under AFF supervision. |
| **2. Role Scope & Certificate Boundaries** | Card 2 (Paired Row A — Right) | `<h2>` + Certificate seal box + `<ul>` | Non-clinical role: peer educators/volunteers who educate & refer; never diagnose, prescribe, treat, or give medical advice. Certificate status: completion recognition only — **not** a medical, clinical, or first-aid professional licence. Certification standards: **10/12** online classes + homework · **4/4** offline practicals + skill checks · **1+** AFF medical camp shift · **60%+** final quiz. |
| **3. Child Safeguarding & Online Conduct** | Card 3 (Full-Width) | `<h2>` + 4-pillar grid + helpline banner | 4 pillars: (1) **No Unconsented Recording** — online theory classes never recorded without consent; (2) **Online Boundaries** — private 1-to-1 adult-participant online contact avoided/prohibited outside official AFF channels; (3) **Supervised Ratios** — small practical groups under qualified trainers/doctors & named AFF camp supervisor; (4) **Female Focal Person** — handles abuse, self-harm, or child-marriage concerns aligned with AFF policy & Bangladesh law. Helpline banner (verify before each batch): **`999`** (Emergency services), **`109`** (Violence against women & children), **`1098`** (Child helpline). |
| **4. Practical Training & Medical Camp Safety Rules** | Card 4 (Full-Width, 2-column split) | `<h2>` + Practical `<ul>` + Camp Allowed/Prohibited split | **Left (Doctor Supervised):** First Aid (age-appropriate; snakebite/animal bite → keep person & bitten limb still, go to hospital); CPR (manikin-based, emergency-call steps, non-invasive choking rules — no real abdominal thrusts on peers); Blood Pressure (record readings under supervision, never interpret or advise; doctors review); Blood Glucose (observation only — only doctors/authorized staff prick fingers or handle blood, needles, or sharps). **Right (Camp Volunteering):** Allowed vs Strictly Prohibited visual boxes (see §1.4) + guardian consent & named AFF supervisor required. |
| **5. Privacy, Data Protection & Consultation Terms** | Card 5 (Paired Row B — Left) | `<h2>` + `<ul>` | Data minimization (only info needed for enrolment/safeguarding/supervision; no public personal phone numbers or emails). Confidentiality (individual health info shared only with consent, family/treating clinician, or student safety; external reporting is aggregate only). Gynaecologist consultations: free during course for enrolled students; free lifetime consultation for certified Ambassadors (subject to AFF confirmation of booking method, online/in-person format, visit limits, test/medicine exclusions, and ongoing service availability); minors under 18 require parent/guardian consent & optional parent/guardian/female attendant. |
| **6. Pre-Launch Confirmations & Governance** | Card 6 (Paired Row B — Right) | `<h2>` + checklist `<ul>` | All 5 AFF Board pre-launch items: (1) Course fee, sponsored-seat rules, registration/booking workflow & batch calendar; (2) Language of instruction & student reading materials; (3) Practical session duration (90 minutes recommended, especially CPR) & equipment/kit readiness; (4) Physician review & editorial corrections (Ch. 11 choking/snakebite updates, Ch. 12 menstrual ref to Ch. 3, numbering opening chapter as Ch. 1); (5) Legal, BMDC, and insurance checks for minor safeguarding, online consultations, and camp liability. |
| Bottom Action Bar | Footer Action Card | `<p>` + dual `<Button>` | Label: `AFF Policy & Governance Document • Asian Fertility Foundation, Dhaka.` · Secondary: `Download Policy Guide (PDF)` (disabled inert button until PDF exists in `public/`) · Primary: `View Full Curriculum →` (`href="/curriculum"` — verified existing route). |

#### OCR / Reference Copy Fixes
- Reference Card 1 contains garbled text **`"travel, undıel, under-18"`** → replace with **`"travel/transport arrangements, under-18 gynaecologist consultations, peer blood-pressure practice, and any photography or recording."`**
- Strip all **`[cite: 1, 2]`** tags from source markdown.
- Keep `"verify before each batch"` caveat next to the `999 / 109 / 1098` helpline banner.

---

### 1.2 Asset & Image Integration Contract

Both assets verified on disk with `sharp`:

#### Hero Illustration (`/policy-heading-illustration.avif` — `1344 × 756`, `16:9`, `hasAlpha: false`)
```tsx
<Image
  src="/policy-heading-illustration.avif"
  alt="Mother, schoolgirl in uniform, and female doctor reviewing and signing the HOPE Enrolment and Consent form at an AFF desk"
  width={1344}
  height={756}
  sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) min(720px, calc(100vw - 48px)), min(580px, 46vw)"
  priority
  className="block w-full h-auto aspect-[16/9] object-cover object-top"
/>
```

#### Card 1 Spot Illustration (`/policy-illustration-2.png` — `393 × 381`, `1.03:1`, `hasAlpha: true`)
```tsx
<Image
  src="/policy-illustration-2.png"
  alt="Mother and daughter signing the HOPE consent form together"
  width={393}
  height={381}
  sizes="(max-width: 639px) 144px, 160px"
  className="w-[144px] sm:w-[160px] h-auto shrink-0 object-contain"
/>
```

#### Upscaling & Clipping Verification (`390×844`, `768×1024`, `1280×800`)

| Asset | `390×844` (Mobile) | `768×1024` (Tablet) | `1280×800` (Desktop) | Upscaling / Clipping Check |
| --- | --- | --- | --- | --- |
| `/policy-heading-illustration.avif` (`1344×756`) | `358 × 201px` (`0.27×`) | `720 × 405px` (`0.54×`) | `582 × 327px` (`0.43×`) | Zero upscaling; `object-top` protects shield badge, faces, and consent form |
| `/policy-illustration-2.png` (`393×381`) | `144 × 140px` (`0.37×`, `2×` = `288px ≤ 393px`) | `160 × 155px` (`0.41×`, `2×` = `320px ≤ 393px`) | `160 × 155px` (`0.41×`, `2×` = `320px ≤ 393px`) | Razor-sharp even at `2×` DPR; transparent PNG blends cleanly onto white card surface |

---

### 1.3 Child Safeguarding Helpline & Badge Highlight Math

- **Banner container:** `mt-5 rounded-xl border border-[#EBC7D6] bg-[#FFF0F4] px-4 py-3.5 sm:px-5 sm:py-4`
- **Contrast check:**
  - Heading `#5B1430` on `#FFF0F4` ≈ **`10.2:1`** (passes WCAG AAA `7:1`).
  - Pill link `#6D1036` on `#FFFFFF` ≈ **`9.5:1`** (passes WCAG AAA `7:1`).
- **Font size & touch target:**
  - Banner lead: `text-sm sm:text-base font-semibold text-[#5B1430]` (`14px` mobile, `16px` `sm+`).
  - Sub-note: `text-[13px] font-medium text-[#6B4A57]` (`13px` floor respected).
  - Each helpline pill (`<a href="tel:999">`, `tel:109`, `tel:1098`): `min-h-[48px] px-4 py-2 text-sm sm:text-[15px] font-bold` — stacks/wraps cleanly via `flex flex-wrap gap-2.5` on `<md` with **zero clipping or overflow** at `390px`.

---

### 1.4 Allowed vs. Prohibited Camp Task Layout (Section 4)

Section 4 splits into 2 columns on `lg:` (`grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8`). Inside the **Medical Camp Volunteering Boundary** column, Allowed and Strictly Prohibited tasks are visually separated into two high-contrast boxes so parents and students scan the rules in under 2 seconds:

- **Allowed Box:** `rounded-xl border border-[#CBE6D4] bg-[#F2FAF5] p-4`
  - Header & items: `#174B2E` text (contrast **`≈ 9.4:1`** on `#F2FAF5`) with green checkmark SVG icon (`text-[#1A633A]`, `aria-hidden="true"`).
- **Strictly Prohibited Box:** `rounded-xl border border-[#F2C9CE] bg-[#FFF3F4] p-4`
  - Header & items: `#7A1424` text (contrast **`≈ 8.8:1`** on `#FFF3F4`) with red warning triangle SVG icon (`text-[#9A1B2E]`, `aria-hidden="true"`).
- **Supervision note below:** `text-[13.5px] font-medium text-[#4E3D45] flex items-start gap-2`.
- All items stay `text-[13.5px] sm:text-[14px] leading-[1.45]` on every viewport.

---

### 1.5 Layer & Stacking Contract (`z-index` Table)

| Layer / Element | `z-index` Classes | Stacking Context Trigger | Notes |
| --- | --- | --- | --- |
| `<main>` radial blush wash | `relative z-0` | `relative z-0` | Uses `overflow-x-clip` (**never** `overflow-hidden`). |
| Policy `<section>` cards | `relative z-10` | `PolicyReveal` (`motion.div` `transform`) | GPU-only `transform` (`y`) and `opacity`. Zero `overflow-hidden` on cards. |
| Hero illustration `<figure>` | `relative z-10` | `overflow-hidden` **only** on inner `<figure>` | Clips image corners only; does not clip sibling shadows or focus rings. |
| Interactive pills / buttons | `focus-visible:relative focus-visible:z-20` | Focus state | Prevents focus ring clipping behind sibling borders. |
| Global fixed `<header>` (`NavbarShell.tsx`) | `z-50` | `fixed top-0 z-50` | Solid opaque `bg-[#FBE4EE]` on `/policy`. `pt-20 md:pt-24` clears `h-14` (`56px`). |

**Stacking Flag:** Never apply `transform`, `filter`, or `backdrop-blur` to `<main>`. `PolicyReveal` wraps individual cards/columns only.

---

### 1.6 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Block | `base` (`< 768px`) | `md` (`768px – 1023px`) | `lg` (`≥ 1024px`) |
| --- | --- | --- | --- |
| `<main>` padding | `pt-20 pb-14 px-4` | `sm:px-6 md:pt-24 md:pb-16` | `lg:px-8 lg:pt-24 lg:pb-20` |
| Hero split grid | `grid-cols-1 gap-7` | `md:gap-8` | `lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-10 xl:gap-12` |
| Hero `<h1>` | `text-[34px] leading-[1.08]` | `sm:text-[42px] md:text-[48px]` | `lg:text-[52px] xl:text-[56px] leading-[1.06]` |
| Paired Row A (Cards 1 & 2) | `grid-cols-1 gap-5` | `md:gap-6` | `lg:grid-cols-2 items-stretch` |
| Card 1 spot illustration row | `flex-col items-center gap-4` | `sm:flex-row sm:items-start sm:gap-5` | unchanged |
| Card 3 safeguarding pillars | `grid-cols-1 gap-4` | `sm:grid-cols-2 sm:gap-5` | `lg:grid-cols-4 lg:gap-5` |
| Helpline banner pills | `flex flex-wrap gap-2.5` | `items-center gap-3` | unchanged |
| Card 4 practical vs camp split | `grid-cols-1 gap-6` | `md:gap-7` | `lg:grid-cols-2 lg:gap-8` |
| Paired Row B (Cards 5 & 6) | `grid-cols-1 gap-5` | `md:gap-6` | `lg:grid-cols-2 items-stretch` |
| Bottom action bar | `flex-col items-stretch gap-4` | `md:gap-5` | `lg:flex-row lg:items-center lg:justify-between` |
| Bottom buttons | `flex-col items-stretch gap-3` | `sm:flex-row sm:items-center` | `lg:shrink-0` |

---

## 2. Exact Files & Typed Data Contracts

Create these **3 new files only**. Do not edit any existing file.

1. **`components/policy/policyData.ts`** — Pure TypeScript data module (no `"use client"`).
2. **`components/policy/PolicyReveal.tsx`** — Small `"use client"` leaf using GPU-only `motion/react` (`opacity`, `y`) and `useReducedMotion()`.
3. **`app/policy/page.tsx`** — Pure **Server Component** rendering semantic HTML, verified `next/image` assets, inline SVG icons (`aria-hidden="true"`), and all constants from `policyData.ts`.

### 2.1 `components/policy/policyData.ts` Exports

```ts
export interface PolicyPillar {
  id: string;
  title: string;
  description: string;
  icon: "video-off" | "lock" | "users" | "shield-heart";
}

export interface HelplineItem {
  number: string;
  label: string;
}

export interface PracticalRule {
  title: string;
  rule: string;
}

export interface CampRules {
  allowed: string[];
  prohibited: string[];
  supervisionNote: string;
}

export interface PolicySections {
  heroBadges: string[];
  enrolmentTopPoints: { label: string; text: string }[];
  enrolmentBottomPoints: { label: string; text: string }[];
  roleScopePoints: { label: string; text: string }[];
  safeguardingPillars: PolicyPillar[];
  practicalRules: PracticalRule[];
  privacyAndConsultation: { label: string; text: string }[];
  preLaunchConfirmations: string[];
}

export const POLICY_SECTIONS: PolicySections = {
  heroBadges: [
    "Dual Consent Required",
    "Strict Non-Clinical Scope",
    "Child Protection Audited",
  ],
  enrolmentTopPoints: [
    {
      label: "Target:",
      text: "Adolescent girls in Classes 8–9 (direct family enrolment with AFF for the pilot; school partnerships are a later phase).",
    },
    {
      label: "Dual Consent:",
      text: "Written parent/guardian consent plus the student's own agreement/assent are required before enrolment.",
    },
  ],
  enrolmentBottomPoints: [
    {
      label: "Specific Consents:",
      text: "Separate written guardian consent for medical camp volunteering, travel/transport arrangements, under-18 gynaecologist consultations, peer blood-pressure practice, and any photography or recording.",
    },
    {
      label: "Make-up Policy:",
      text: "Missed requirements may be completed with a later batch under AFF supervision.",
    },
  ],
  roleScopePoints: [
    {
      label: "Non-Clinical Scope:",
      text: "Health Ambassadors are peer educators and volunteers who educate and refer; they never diagnose, prescribe, treat, or give medical advice.",
    },
    {
      label: "Certificate Status:",
      text: "Recognizes completion of educational and volunteering requirements — not a medical, clinical, or first-aid professional licence.",
    },
    {
      label: "Certification Standards:",
      text: "Attend ≥10/12 online classes + homework; complete all 4 offline practicals & pass each skill check; volunteer ≥1 shift at an AFF free medical camp; score ≥60% on the final quiz.",
    },
  ],
  safeguardingPillars: [
    {
      id: "recording",
      title: "No Unconsented Recording",
      description: "Online theory classes are never recorded without explicit consent.",
      icon: "video-off",
    },
    {
      id: "boundaries",
      title: "Online Boundaries",
      description: "Private 1-to-1 adult-participant contact is avoided/prohibited outside official AFF channels.",
      icon: "lock",
    },
    {
      id: "ratios",
      title: "Supervised Ratios",
      description: "Small practical groups under qualified trainers/doctors; named AFF camp supervisor assigned.",
      icon: "users",
    },
    {
      id: "focal",
      title: "Female Focal Person",
      description: "Handles abuse, self-harm, or child-marriage concerns under AFF policy and Bangladesh law.",
      icon: "shield-heart",
    },
  ],
  practicalRules: [
    {
      title: "Basic First Aid:",
      rule: "Age-appropriate limits; for animal or snakebites, keep the person and bitten limb still and go to hospital immediately.",
    },
    {
      title: "CPR & Emergency Response:",
      rule: "Manikin-based practice and emergency-call steps; choking drills use non-invasive rules (no real abdominal thrusts on peers).",
    },
    {
      title: "Blood Pressure Measurement:",
      rule: "Record digital readings under supervision; participants never interpret results or advise (doctors review readings).",
    },
    {
      title: "Blood Glucose Screening Awareness:",
      rule: "Observation only — only doctors or authorized health staff perform finger-pricks or handle blood, needles, or sharps.",
    },
  ],
  privacyAndConsultation: [
    {
      label: "Data Minimization:",
      text: "Collect only information necessary for enrolment, safeguarding, and supervision; no personal phone numbers or emails published on public pages.",
    },
    {
      label: "Confidentiality:",
      text: "Individual health data is shared only with consent, with the family/treating clinician, or to protect student safety; external reporting uses aggregate data only.",
    },
    {
      label: "Gynaecologist Consultations:",
      text: "Free during the course for enrolled students; free lifetime consultation for certified Ambassadors (subject to AFF confirmation of booking method, online/in-person format, visit limits, test/medicine exclusions, and ongoing service availability). Minors under 18 require parent/guardian consent; a parent, guardian, or female attendant may be present.",
    },
  ],
  preLaunchConfirmations: [
    "Course fee, sponsored-seat rules, registration/booking workflow, and batch calendar",
    "Language of instruction and student reading materials",
    "Practical session duration (90 minutes recommended, especially for CPR) and equipment/kit readiness",
    "Physician review and editorial corrections (Ch. 11 choking/snakebite updates, Ch. 12 menstrual reference to Ch. 3, numbering opening chapter as Ch. 1)",
    "Legal, BMDC, and insurance checks for minor safeguarding, online consultations, and camp liability",
  ],
};

export const HELPLINES: HelplineItem[] = [
  { number: "999", label: "Emergency Services" },
  { number: "109", label: "Violence Against Women & Children" },
  { number: "1098", label: "Child Helpline" },
];

export const CAMP_RULES: CampRules = {
  allowed: [
    "Registering visitors",
    "Guiding queues",
    "Distributing leaflets",
    "Handwashing demonstrations",
    "Supervised record support",
  ],
  prohibited: [
    "Clinical care or diagnosing",
    "Prescribing or advising on treatment",
    "Handling blood, needles, or sharps",
  ],
  supervisionNote:
    "Written parent/guardian consent and a named AFF supervisor are required for every camp shift.",
};
```

### 2.2 `components/policy/PolicyReveal.tsx` Contract

```tsx
"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface PolicyRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export default function PolicyReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: PolicyRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.1 },
          })}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

### 2.3 Copy-Pasteable Tailwind Class Strings (`app/policy/page.tsx`)

- **Metadata export:**
  - `title: "Policy, Safeguarding & Governance | HOPE — AFF Health Ambassador Programme"`
  - `description: "Official HOPE by AFF policy framework covering dual consent, non-clinical role boundaries, child safeguarding, practical & camp safety rules, privacy, and pre-launch governance."`
- **`<main>` wrapper:**
  `relative z-0 min-h-screen overflow-x-clip bg-[radial-gradient(ellipse_at_50%_0%,#FBE4EE_0%,#FDF3F7_38%,#FFF9FB_100%)] text-[#2B1B24]`
- **Inner container:**
  `mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-20 pb-14 md:pt-24 md:pb-16 lg:pb-20 space-y-5 md:space-y-6`
- **Hero grid:**
  `grid grid-cols-1 gap-7 md:gap-8 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-10 xl:gap-12 pt-4 pb-2`
- **Hero `<h1>`:**
  `mt-4 font-serif text-[34px] sm:text-[42px] md:text-[48px] lg:text-[52px] xl:text-[56px] font-bold leading-[1.08] lg:leading-[1.06] tracking-[-0.02em] text-[#6D1036]`
- **Hero lead `<p>`:**
  `mt-4 max-w-[52ch] text-[15px] sm:text-[16px] leading-[1.6] text-[#4E3D45]`
- **Hero badge (`<li>`):**
  `inline-flex items-center rounded-full border border-[#F0D5DF] bg-[#FCEEF3] px-3.5 py-1.5 text-[13px] font-semibold text-[#5B1733]`
- **Hero illustration `<figure>`:**
  `relative z-10 overflow-hidden rounded-[22px] border-2 border-white bg-[#FCEEF3] shadow-[0_18px_46px_-14px_rgba(142,18,69,0.18)]`
- **Shared policy card surface:**
  `relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)]`
- **Paired card grid (Row A & Row B):**
  `grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-2 items-stretch`
- **Card 2 Certificate seal box:**
  `mt-4 rounded-xl border border-[#F0DCE4] bg-[#FCF4F7] px-4 py-3.5 flex items-center gap-3.5`
- **Card 3 4-pillar grid:**
  `mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4`
- **Card 3 helpline banner:**
  `mt-6 rounded-xl border border-[#EBC7D6] bg-[#FFF0F4] px-4 py-3.5 sm:px-5 sm:py-4`
- **Helpline `<a href="tel:...">` pill:**
  `inline-flex items-center gap-1.5 min-h-[48px] rounded-full border border-[#EBC7D6] bg-white px-4 py-2 text-sm sm:text-[15px] font-bold text-[#6D1036] hover:bg-[#FCE8EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 focus-visible:relative focus-visible:z-20 transition-colors`
- **Card 4 split grid:**
  `mt-5 grid grid-cols-1 gap-6 md:gap-7 lg:grid-cols-2 lg:gap-8`
- **Camp Allowed box:**
  `rounded-xl border border-[#CBE6D4] bg-[#F2FAF5] p-4 text-[#174B2E]`
- **Camp Prohibited box:**
  `rounded-xl border border-[#F2C9CE] bg-[#FFF3F4] p-4 text-[#7A1424]`
- **Bottom Action Bar:**
  `relative z-10 rounded-[20px] border border-[#EBC7D6] bg-[#FDF1F5] p-5 sm:p-6 lg:p-7 flex flex-col gap-4 md:gap-5 lg:flex-row lg:items-center lg:justify-between`
- **Bottom buttons:**
  - Secondary (no PDF yet): `<Button type="button" disabled variant="outline-burgundy" shape="rounded" size="md" className="min-h-[48px] px-6 justify-center" title="Policy Guide PDF will be enabled prior to cohort launch">` → `Download Policy Guide (PDF)`
  - Primary: `<Button href="/curriculum" variant="primary" shape="rounded" size="md" className="min-h-[48px] px-6 justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2">` → `View Full Curriculum →`

---

## 3. Explicit Forbidden List

Flash worker **MUST NOT**:

1. **Do NOT** edit `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/about/page.tsx`, `app/curriculum/page.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/NavbarShell.tsx`, `components/Hero.tsx`, or `components/Footer.tsx`.
2. **Do NOT** reference the missing filename `2xjpgxe4bd0e.jpg` — use `/policy-heading-illustration.avif` and `/policy-illustration-2.png`.
3. **Do NOT** upscale `public/policy-illustration-2.png` above `160px` wide (intrinsic `393 × 381`).
4. **Do NOT** duplicate mobile/tablet/desktop DOM trees.
5. **Do NOT** put `overflow-hidden` on `<main>` or policy cards (use `overflow-x-clip` on `<main>`; `overflow-hidden` allowed **only** on hero `<figure>`).
6. **Do NOT** shrink any body, list, badge, or helpline copy below `13px` on `<md` (or anywhere).
7. **Do NOT** render `[cite: 1, 2]`, the OCR typo `undıel`, personal phone numbers, or email addresses.
8. **Do NOT** soften or drop any clinical/safeguarding boundary (snakebite, non-invasive choking, BP no-interpretation, glucose observation-only, camp prohibited actions, under-18 attendant/consent, or pre-launch board review items).
9. **Do NOT** install any new npm package or link `Download Policy Guide (PDF)` to a non-existent `.pdf` file.
10. **Do NOT** animate layout properties (`width`, `height`, `top`, `left`, `margin`) in `motion/react`.

---

## 4. Execution Micro-Tasks (Max 5)

### Task 1: Create `components/policy/policyData.ts`
- Write all typed exports from §2.1 verbatim with brief section comments.
- Confirm zero `[cite:]` tags, zero personal phone numbers/emails, zero OCR typos.
- **Verify:** `npx.cmd tsc --noEmit` exits `0`.

### Task 2: Create `components/policy/PolicyReveal.tsx`
- Write the `"use client"` GPU-only reveal leaf from §2.2 verbatim.
- Confirm `useReducedMotion()` short-circuits cleanly to a static `<div>`.
- **Verify:** `npx.cmd tsc --noEmit` exits `0`.

### Task 3: Create `app/policy/page.tsx`
- Build as a pure Server Component (no `"use client"` directive).
- Render Hero Split + all 6 Policy Sections + Bottom Action Bar using exact Tailwind strings from §2.3, exact `next/image` props from §1.2, Allowed/Prohibited split boxes from §1.4, and inline SVG icons (`aria-hidden="true"`).
- **Verify:** `npx.cmd tsc --noEmit` exits `0`.

### Task 4: Production Build Verification
- Run `npm run build` and verify `/policy` builds cleanly as a static route with zero TypeScript or Next.js errors.
- **Verify:** `npm run build` exits `0` and lists `○ /policy`.

### Task 5: Visual & Overflow Check Across 3 Viewports
- Open `/policy` and verify:
  1. **`390×844` (Mobile):** solid blush navbar clears hero cleanly, single-column readable cards, Card 1 spot image crisp (`144px`), helpline banner pills (`999`, `109`, `1098`) `>= 48px` tall and high-contrast, Allowed/Prohibited boxes clearly separated, all copy `>= 13px`.
  2. **`768×1024` (Tablet):** 2-column safeguarding pillars, clean Card 1 row layout, crisp hero illustration (`720px`), balanced CTA bar.
  3. **`1280×800` (Desktop):** split hero with mother-daughter-doctor illustration, balanced Row A & Row B card pairs, 4-column safeguarding row, 2-column practical vs camp split, single-row bottom action bar.
- **Verify:** `document.documentElement.scrollWidth <= document.documentElement.clientWidth` at all 3 viewports, zero broken images, zero console errors.

---

## 5. Worker Handoff Block (Decision Gate)

**Stop and report a 3-line diff proposal instead of guessing** if any of the following conflicts arise:
1. Either `/policy-heading-illustration.avif` or `/policy-illustration-2.png` fails Next.js image optimization or renders clipped.
2. You need to update `components/NavbarNav.tsx` (add `Policy & Governance` → `/policy`) or `components/Footer.tsx` (wire `Child Safeguarding Policy` / `Privacy Policy` → `/policy`).
3. A finalized Policy Guide PDF is added to `public/` and needs its exact filename wired to `Download Policy Guide (PDF)`.

**3-Line Diff Proposal Format (use only if blocked):**
- `Conflict:` `<exact file path, line, or missing asset>`
- `Proposed change:` `<minimal 1-line edit>`
- `Impact:` `<routes/components affected>`
