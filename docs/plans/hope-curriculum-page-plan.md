# HOPE — Full Curriculum (`/curriculum`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Build the dedicated **icon-only editorial Full Curriculum** page at `app/curriculum/page.tsx` using a **single DOM tree**, Server Component architecture, Tailwind v3 utility classes, minimal inline SVG line icons (`aria-hidden="true"`), and GPU-only `motion/react` reveals inside a tiny client leaf.  
> **Stack:** Next.js `^16.5.3` (App Router), React `^19.3.1`, TypeScript `^7.0.2`, Tailwind CSS `^3.4.19` (use Tailwind v3 syntax only), `motion` `^15.0.3` (`motion/react`).  
> **Source of Truth:** `docs/source_of_truth/finalized_curriculum.md`  
> **UI Reference:** Attached desktop reference (`public/Curriculum_page_referrence.webp`)

> [!IMPORTANT]
> **Verified Repo Constraints (Read Before Coding):**
> - **NO `lucide-react` installed:** `package.json` contains only `next`, `react`, `react-dom`, `motion`, `framer-motion`. Do **not** install `lucide-react`; use minimal inline line `<svg>` icons (`viewBox="0 0 24 24"`, `strokeWidth="1.75"`, `aria-hidden="true"`).
> - **Icon-only visual rule:** Strictly **NO illustrations, NO character artwork, NO photos, NO spot-image banners** anywhere on `/curriculum`.
> - **No syllabus PDF in `public/`:** `Download Syllabus (PDF)` must be rendered as a **disabled inert button** (no broken `404` `href`).
> - **Navbar already updated:** `components/NavbarShell.tsx` already renders a solid opaque blush navbar (`bg-[#FBE4EE]`) with `data-theme="light"` on all non-homepage routes (`pathname !== "/"`). Do **not** modify `NavbarShell.tsx`, `Navbar.tsx`, or `NavbarNav.tsx`.
> - **Truncated final line in source doc:** `docs/source_of_truth/finalized_curriculum.md` line 83 ends mid-phrase (`helplines **999**, **109**, and **1098** verified per`). Do **not** invent the missing trailing words, dates, or verification authority.
> - **Strip citation markers:** Never render `[cite: 1]` or `[cite: 2]` in public UI copy.

---

## 1. Required Reasoning & Calculations (Show Your Work First)

### 1.1 Content-to-Card Fidelity & Safety Audit

Every item from `docs/source_of_truth/finalized_curriculum.md` is mapped below with **zero dropped clinical boundaries**, **zero personal phone numbers**, and **zero email addresses**.

| Source Item (`finalized_curriculum.md`) | Target Section / Card | Semantic HTML | Exact Safety / Fidelity Details Preserved |
| --- | --- | --- | --- |
| Eyebrow, `<h1>`, Guiding Rule, Summary Pills, Pull-Quote | Hero Header | `<header>` + `Pill` + `<h1>` + `<p>` + `<ul>` + `<blockquote>` | Eyebrow: `AFF HEALTH AMBASSADOR PROGRAMME` · `<h1>`: `Full Curriculum` · Lead: `Educate and refer, never diagnose. 16-week structured health education for adolescent girls (Classes 8–9), developed by the Asian Fertility Foundation (AFF), Dhaka.` · 4 pills: `16 Weeks Total`, `Classes 8–9`, `Doctor-Led`, `Structured 16-Week Journey` |
| Program Structure Table (7 rows) | **Program Structure at a Glance** | `<h2>` + `<dl>` (chip strip) | `16 Weeks` (`1 class/week, 45 min`), `12 Online Classes` (`with reading chapters`), `4 Offline Practicals` (`groups of 5, doctor-supervised`), `Batch Size: 15`, `Doctor-Led`, `Medical Camp Shift` (`compulsory, supervised`), `Certificate` (`completion recognition — not a medical or first-aid licence`) |
| 45-Min Breakdown (`5/20/10/7/3`) | **How Each 45-Minute Online Class Runs** | `<h2>` + proportional bar + `<dl>` | `5m` Recap (`Recap and today's goals`) · `20m` Doctor-Led Lesson (`Live physician lecture`) · `10m` Group Activity (`Interactive peer exercises`) · `7m` Q&A & Myth Check (`Anonymous questions & myth check`) · `3m` Wrap-Up (`Key message, warning signs & homework`) |
| All 12 Online Theory Classes (Topics + Main Content + Student Activity) | **12 Online Theory Classes** | `<h2>` + `<ol>` (12 `<article>` chips) | Every class preserves its **number (`1`–`12`), title, main content, AND student activity** (`Fact-check a health message`, `Puberty myths and facts`, `Cycle calendar`, `Plan a low-cost iron-rich meal`, `Posture check`, `Handwashing demonstration`, `Family health habits plan`, `Breathing and grounding`, `Five-question post check`, `Boundary-setting role-play`, `Emergency scenarios`, `Personal action plan and pledge`) |
| Practical 1: Basic First Aid | **4 Offline Practical Trainings** (Card 1) | `<h3>` + `<dl>` | Skills: `Cuts, burns, nosebleed, fainting, sprain, and animal/snakebite response (keep the person and bitten limb still, go to hospital)`. Assessment: `Manage two scenarios using Check, Call, Care.` |
| Practical 2: CPR and Emergency Response | **4 Offline Practical Trainings** (Card 2) | `<h3>` + `<dl>` | Skills: `Scene safety, calling 999, manikin chest compressions, recovery position, AED awareness, and age-appropriate choking response (5 back blows alternating with 5 abdominal thrusts for adults/children over 1 without real thrusts on peers; chest thrusts for infants under 1).` Assessment: `Return demonstration on a manikin.` |
| Practical 3: Blood Pressure Measurement | **4 Offline Practical Trainings** (Card 3) | `<h3>` + `<dl>` | Skills: `Resting before measurement, cuff sizing, arm positioning, using a digital monitor, and recording readings.` Safety boundary & assessment: `Participants do not interpret readings or advise (doctors review them); take and record one reading correctly.` |
| Practical 4: Blood Glucose Screening Awareness | **4 Offline Practical Trainings** (Card 4) | `<h3>` + `<dl>` | Skills: `Why screening matters, fasting vs. random tests, glucometer basics, hygiene, and safe sharps disposal.` Safety boundary & assessment: `Observation only — only doctors or authorized staff prick fingers or handle blood; explain steps and when to see a doctor.` |
| Camp Volunteering Rules | Paired Card — Left: **Compulsory Medical Camp Volunteering** | `<h2>` + `<ul>` | Prerequisite: after completing all 4 practicals, volunteer at least once under a named AFF supervisor with written parent/guardian consent. **Allowed roles:** registering visitors, guiding queues, distributing leaflets, handwashing demos, recording approved info. **Restricted actions:** no diagnosing, prescribing, advising on treatment, or handling blood, needles, or sharps. **Safeguards:** strict patient privacy, written guardian consent, named AFF supervision. |
| Certification Thresholds + Gynaecologist Support | Paired Card — Right: **Certification & Support** | `<h2>` + `<dl>` + `<p>` | **Requirements:** Attend **10/12** online classes & complete homework · Complete **4/4** practicals & pass each skill check · Volunteer **1+** medical camp shift · Score **60%+** on final quiz. **Note:** `Missed requirements can be completed with a later batch.` **Support:** Free gynaecologist consultation during the course + free lifetime consultation for certified Ambassadors (subject to AFF confirmation of booking format, visit limits, test/medicine exclusions, and service continuity; guardian consent and optional guardian/female attendant for minors under 18). |
| Safeguarding & Helplines (`999`, `109`, `1098`) | Bottom Safeguarding & CTA Bar | `<h2>` (sr-only or compact label) + `<ul>` + `<a href="tel:...">` + dual CTAs | Child protection summary: parent/guardian consent + student assent; zero unconsented recording; no private 1-to-1 adult-participant online contact; female focal person for abuse, self-harm, or child-marriage concerns. Helplines: **`999`** (Emergency), **`109`** (Women & Children), **`1098`** (Child Helpline). CTAs: `Enroll Now →` (`href="/#fees-and-seats"`), `Download Syllabus (PDF)` (disabled inert button). |

#### OCR / Reference Copy Fixes (Apply Before Coding)

| Issue in Reference Image | Source of Truth / Fix |
| --- | --- |
| Structure chip reads **`'16 Weeks`** (stray apostrophe artifact) | Fix to **`16 Weeks`** |
| Header/pill duration wording (verify no `18-Week` typo anywhere) | Confirm **`16-Week`** / **`16 Weeks`** everywhere (`12` online + `4` offline) |
| Timeline Segment 1 reads `Recap` / `Prior review & goals` | Align to **`Recap`** / **`Recap & today's goals`** |
| Timeline Segment 5 reads `Wrap-Up` / `Key message & homework` | Preserve source detail: **`Key message, warning signs & homework`** |
| Practical 1–4 omit snakebite limb rule, choking ratio/no-peer-thrust rule, infant chest thrusts, and observation-only glucose phrasing | Include **exact full safety rules** from `finalized_curriculum.md` above |
| 12-class cards omit the **Student Activity** column from source | Add concise `Activity: ...` footer line inside every class card (`text-[13px]`) |
| Reference omits `[cite: 1]` cleanup reminder | Strip **all** `[cite: 1]` / `[cite: 2]` tags |
| Reference omits `not a medical or first-aid licence` & gynaecologist confirmation caveats | Include both explicitly |

---

### 1.2 45-Minute Timeline Bar Math (`5m / 20m / 10m / 7m / 3m`)

Total duration: `5 + 20 + 10 + 7 + 3 = 45 min` (`100.0%`).

| Segment | Minutes | Exact Formula | Exact % | Rounded Label | Flex Weight (`flexGrow`) | Color Class (Repo Burgundy Ramp) |
| --- | ---: | :--- | ---: | ---: | ---: | --- |
| Recap | `5m` | `5 / 45` | `11.11%` | `11%` | `5` | `bg-[#E6BAC9] text-[#4B142C]` |
| Doctor-Led Lesson | `20m` | `20 / 45` | `44.44%` | `44%` | `20` | `bg-[#8B1E4F] text-white` |
| Group Activity | `10m` | `10 / 45` | `22.22%` | `22%` | `10` | `bg-[#E37A97] text-[#3B0F23]` |
| Q&A & Myth Check | `7m` | `7 / 45` | `15.56%` | `16%` | `7` | `bg-[#F0C2D2] text-[#4B142C]` |
| Wrap-Up | `3m` | `3 / 45` | `6.67%` | `7%` | `3` | `bg-[#F6DAE4] text-[#4B142C]` |
| **Total** | **`45m`** | **`45 / 45`** | **`100.00%`** | **`100%`** | **`45`** | — |

#### Width & Collision Audit (`<md` vs `md:` vs `lg:`)
- **Problem if bar labels sit inline above segments on `<md`:** At `390px` (card inner width `318px`), `6.67%` = **`21.2px`** — `"3m"`, `"7%"`, and `"Wrap-Up"` collide and overflow immediately.
- **Single-DOM-Tree Solution:**
  1. **Proportional Horizontal Bar (`hidden md:flex`)** — NO: remember single DOM tree means **do NOT hide/duplicate the segment data**!
  2. **Pure single DOM tree:**
     - **Bar graphic (decorative visual only, `aria-hidden="true"`):** `flex w-full h-9 md:h-10 rounded-xl overflow-hidden bg-[#F9EDF1]` with 5 `flex` divs using `style={{ flexGrow: segment.minutes }}` (exact `11.1% / 44.4% / 22.2% / 15.6% / 6.7%` ratios). Show percentage text **inside** the bar only on `md:` (`hidden md:inline text-[13px] font-bold`). On `<md`, keep the bar sleek (`h-4`) as a crisp visual ribbon with zero cramped text inside it!
     - **Single `<dl>` Legend Grid right below the bar:** `mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 md:gap-2.5`! Every segment gets its own readable card/cell with a matching color dot, **`5m · Recap`** (`text-[13.5px] font-bold`), **`11%`** badge, and description (`text-[13px]`).
     - At `390px`: single-column list (`318px` wide) → **zero collision, zero micro-type**.
     - At `768px` (`md`, `672px` wide): 5 equal columns (`~126px` each) → `"Doctor-Led Lesson"`, `"Q&A & Myth Check"`, and `"Wrap-Up"` fit cleanly with **zero collision**.
     - At `1280px` (`1160px` wide): 5 equal columns (`~224px` each) → effortless single/two-line rhythm directly beneath the exact proportional `11% / 44% / 22% / 16% / 7%` bar!

---

### 1.3 12-Class & 4-Practical Grid Audit

Outer page container: `max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8`

| Section | `base` (`390px`) | `sm` / `md` (`768px`) | `lg` (`1024px`) | `xl` (`1280px`) | Card Alignment Rule |
| --- | --- | --- | --- | --- | --- |
| **12 Online Theory Classes** | `grid-cols-1 gap-3` (`318px`) | `sm:grid-cols-2 gap-3.5` (`329px`, 6×2) | `lg:grid-cols-4 gap-3.5` (`215px`, 3×4) | `xl:gap-4` (`278px`, 3×4) | `items-stretch`, each card `flex flex-col h-full min-h-[148px]` with `mt-auto` on the `Activity:` line so all bottom baselines align |
| **4 Offline Practicals** | `grid-cols-1 gap-3.5` (`318px`) | `md:grid-cols-2 gap-4` (`328px`, 2×2) | `lg:gap-5` (`442px`, 2×2) | `xl:gap-5` (`570px`, 2×2) | `items-stretch`, each card `flex flex-col h-full min-h-[176px]` |
| **Camp & Certification Pair** | `grid-cols-1 gap-5` (`358px`) | `md:grid-cols-2 gap-5` (`350px`) | `lg:gap-6` (`468px`) | `xl:gap-6` (`596px`) | `items-stretch`, both cards `flex flex-col h-full` |

---

### 1.4 Layer & Stacking Contract (`z-index` Table)

| Layer / Element | `z-index` Classes | Stacking Context Trigger | Notes |
| --- | --- | --- | --- |
| `<main>` page wash (`#FFF5F7` → `#FDF0F4`) | `relative z-0` | `relative z-0` | Uses `overflow-x-clip` (**never** `overflow-hidden`). |
| Editorial white cards (`<section>`) | `relative z-10` | `CurriculumReveal` (`motion.div` `transform`) | Animations strictly use `transform` (`y`) and `opacity`. Zero `overflow-hidden` on cards. |
| Interactive buttons / helpline links | `focus-visible:relative focus-visible:z-20` | Focus ring | Prevents focus outlines from clipping behind sibling card borders. |
| Bottom Safeguarding & CTA Bar | `relative z-10` | Static flow (NOT sticky-blocking content) | Positioned cleanly at the end of `<main>` so mobile users never lose viewport height to a floating bottom bar. |
| Global fixed `<header>` (`NavbarShell.tsx`) | `z-50` | `fixed top-0 z-50` | Solid opaque `bg-[#FBE4EE]` on `/curriculum` (already implemented!). `pt-20 md:pt-24` on `<main>` clears `h-14` (`56px`). |

**Stacking Flag:** `CurriculumReveal` creates a local stacking context via `transform`. Never wrap `<header>` or cross-card overlays inside `CurriculumReveal`. Never apply `transform`, `filter`, or `backdrop-blur` to `<main>`.

---

### 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Block | `base` (`< 768px`) | `md` (`768px – 1023px`) | `lg` (`≥ 1024px`) |
| --- | --- | --- | --- |
| Global `<header>` (`NavbarShell.tsx`) | Already `bg-[#FBE4EE] h-14 z-50` | unchanged | unchanged |
| `<main>` padding | `pt-20 pb-14 px-4` | `sm:px-6 md:pt-24 md:pb-16` | `lg:px-8 lg:pt-24 lg:pb-20` |
| Hero `<h1>` | `text-[36px] leading-[1.06]` | `sm:text-[44px] md:text-[50px]` | `lg:text-[56px]` |
| Hero summary pills | `flex flex-wrap gap-2` | `gap-2.5` | unchanged |
| Structure at a Glance chips | `flex flex-wrap gap-2.5` | `gap-2.5` | `lg:gap-3` |
| Timeline proportional bar | `h-4` (ribbon only, no cramped inner text) | `md:h-10` (`%` text visible inside segments) | unchanged |
| Timeline `<dl>` legend | `grid-cols-1 gap-2.5` | `sm:grid-cols-2 md:grid-cols-5 md:gap-2.5` | `lg:gap-3` |
| 12-Class `<ol>` grid | `grid-cols-1 gap-3` | `sm:grid-cols-2 sm:gap-3.5` | `lg:grid-cols-4 xl:gap-4` |
| 4-Practical grid | `grid-cols-1 gap-3.5` | `md:grid-cols-2 md:gap-4` | `lg:gap-5` |
| Camp + Certification pair | `grid-cols-1 gap-5` | `md:grid-cols-2 md:gap-5` | `lg:gap-6` |
| Bottom Helplines & CTA Bar | `flex-col items-stretch gap-4` | `md:gap-5` | `lg:flex-row lg:items-center lg:justify-between` |
| Bottom CTA Buttons | `flex-col items-stretch gap-3` | `sm:flex-row sm:items-center` | `lg:shrink-0` |

---

## 2. Exact Files & Typed Data Contracts

Create these **3 new files only**. Do not edit any existing file.

1. **`components/curriculum/curriculumData.ts`** — Pure TypeScript data module (no `"use client"`, zero React imports).
2. **`components/curriculum/CurriculumReveal.tsx`** — Small `"use client"` leaf using GPU-only `motion/react` (`opacity`, `y`) and `useReducedMotion()`.
3. **`app/curriculum/page.tsx`** — Pure **Server Component** rendering semantic HTML, inline line SVG icons (`aria-hidden="true"`), and all data from `curriculumData.ts`.

### 2.1 `components/curriculum/curriculumData.ts` Exports

```ts
export interface StructureItem {
  id: string;
  label: string;
  detail: string;
  icon: "calendar" | "laptop" | "kit" | "users" | "stethoscope" | "hospital" | "award";
}

export interface TimelineSegment {
  id: string;
  minutes: number;
  minutesLabel: string;
  percentLabel: string;
  title: string;
  description: string;
  barClass: string;
  dotClass: string;
}

export interface OnlineClassItem {
  number: number;
  title: string;
  content: string;
  activity: string;
  icon:
    | "book"
    | "sparkles"
    | "calendar"
    | "apple"
    | "activity"
    | "shield-plus"
    | "heart-pulse"
    | "moon"
    | "smartphone"
    | "lock"
    | "alert"
    | "graduation";
}

export interface PracticalItem {
  number: number;
  title: string;
  skills: string;
  boundaryOrAssessmentLabel: string;
  boundaryOrAssessment: string;
  icon: "clipboard-plus" | "heart-pulse" | "stethoscope" | "droplet";
}

export interface CertificationRequirement {
  label: string;
  standard: string;
}

export interface HelplineItem {
  number: string;
  label: string;
}

export const HERO_PILLS: string[] = [
  "16 Weeks Total",
  "Classes 8–9",
  "Doctor-Led",
  "Structured 16-Week Journey",
];

export const STRUCTURE_ITEMS: StructureItem[] = [
  { id: "duration", label: "16 Weeks", detail: "1 class/week, 45 min", icon: "calendar" },
  { id: "theory", label: "12 Online Classes", detail: "Matching reading chapters", icon: "laptop" },
  { id: "practicals", label: "4 Offline Practicals", detail: "Groups of 5, doctor-supervised", icon: "kit" },
  { id: "batch", label: "Batch Size: 15", detail: "15 girls per batch", icon: "users" },
  { id: "instructors", label: "Doctor-Led", detail: "Professionally trained doctors", icon: "stethoscope" },
  { id: "camp", label: "Medical Camp Shift", detail: "Compulsory AFF camp", icon: "hospital" },
  { id: "certificate", label: "Certificate", detail: "Completion recognition only", icon: "award" },
];

export const TIMELINE_SEGMENTS: TimelineSegment[] = [
  {
    id: "recap",
    minutes: 5,
    minutesLabel: "5m",
    percentLabel: "11%",
    title: "Recap",
    description: "Recap & today's goals",
    barClass: "bg-[#E6BAC9] text-[#4B142C]",
    dotClass: "bg-[#E6BAC9]",
  },
  {
    id: "lesson",
    minutes: 20,
    minutesLabel: "20m",
    percentLabel: "44%",
    title: "Doctor-Led Lesson",
    description: "Live physician lecture",
    barClass: "bg-[#8B1E4F] text-white",
    dotClass: "bg-[#8B1E4F]",
  },
  {
    id: "activity",
    minutes: 10,
    minutesLabel: "10m",
    percentLabel: "22%",
    title: "Group Activity",
    description: "Interactive peer exercises",
    barClass: "bg-[#E37A97] text-[#3B0F23]",
    dotClass: "bg-[#E37A97]",
  },
  {
    id: "qa",
    minutes: 7,
    minutesLabel: "7m",
    percentLabel: "16%",
    title: "Q&A & Myth Check",
    description: "Anonymous questions & myth check",
    barClass: "bg-[#F0C2D2] text-[#4B142C]",
    dotClass: "bg-[#F0C2D2]",
  },
  {
    id: "wrapup",
    minutes: 3,
    minutesLabel: "3m",
    percentLabel: "7%",
    title: "Wrap-Up",
    description: "Key message, warning signs & homework",
    barClass: "bg-[#F6DAE4] text-[#4B142C]",
    dotClass: "bg-[#F6DAE4]",
  },
];

export const CLASSES: OnlineClassItem[] = [
  {
    number: 1,
    title: "Health Literacy & Ethics",
    content: "Reliable information, consent, privacy, three levels of prevention.",
    activity: "Fact-check a health message",
    icon: "book",
  },
  {
    number: 2,
    title: "Growth, Puberty & Hormones",
    content: "Glands, hormones, body and mood changes.",
    activity: "Puberty myths and facts",
    icon: "sparkles",
  },
  {
    number: 3,
    title: "Menstrual Health",
    content: "Cycle phases, tracking, hygiene, warning signs.",
    activity: "Cycle calendar",
    icon: "calendar",
  },
  {
    number: 4,
    title: "Nutrition & Micronutrients",
    content: "Balanced plate, anaemia, iron and vitamin C.",
    activity: "Plan a low-cost iron-rich meal",
    icon: "apple",
  },
  {
    number: 5,
    title: "Bones, Activity & Posture",
    content: "Bone mass, 60 min daily activity, ergonomics.",
    activity: "Posture check",
    icon: "activity",
  },
  {
    number: 6,
    title: "Hygiene, Infections & Vaccines",
    content: "Handwashing, ORS, dengue, HPV vaccine.",
    activity: "Handwashing demonstration",
    icon: "shield-plus",
  },
  {
    number: 7,
    title: "Metabolic Health & Cancer Awareness",
    content: "Diabetes, blood pressure, warning signs, tobacco.",
    activity: "Family health habits plan",
    icon: "heart-pulse",
  },
  {
    number: 8,
    title: "Stress, Sleep & Resilience",
    content: "Stress response, sleep, coping, asking for help.",
    activity: "Breathing and grounding",
    icon: "moon",
  },
  {
    number: 9,
    title: "Digital Wellness & Body Image",
    content: "Edited images, misinformation, privacy, cyberbullying.",
    activity: "Five-question post check",
    icon: "smartphone",
  },
  {
    number: 10,
    title: "Relationships, Consent & Boundaries",
    content: "Safe and unsafe touch, assertiveness, child marriage, helplines.",
    activity: "Boundary-setting role-play",
    icon: "lock",
  },
  {
    number: 11,
    title: "Emergency First Aid & Safety",
    content: "Check, Call, Care; home, road, water and disaster safety.",
    activity: "Emergency scenarios",
    icon: "alert",
  },
  {
    number: 12,
    title: "Becoming a Health Ambassador",
    content: "Listening, referral, limits of peer support, camp preparation.",
    activity: "Personal action plan and pledge",
    icon: "graduation",
  },
];

export const PRACTICALS: PracticalItem[] = [
  {
    number: 1,
    title: "Practical 1: Basic First Aid",
    skills:
      "Cuts, burns, nosebleed, fainting, sprain, and animal/snakebite response (keep the person and bitten limb still, go to hospital).",
    boundaryOrAssessmentLabel: "Assessment:",
    boundaryOrAssessment: "Manage two scenarios using Check, Call, Care.",
    icon: "clipboard-plus",
  },
  {
    number: 2,
    title: "Practical 2: CPR & Emergency Response",
    skills:
      "Scene safety, calling 999, manikin chest compressions, recovery position, AED awareness, and age-appropriate choking response (5 back blows alternating with 5 abdominal thrusts for adults/children over 1 without real thrusts on peers; chest thrusts for infants under 1).",
    boundaryOrAssessmentLabel: "Assessment:",
    boundaryOrAssessment: "Return demonstration on a manikin.",
    icon: "heart-pulse",
  },
  {
    number: 3,
    title: "Practical 3: Blood Pressure Measurement",
    skills:
      "Resting before measurement, cuff sizing, arm positioning, using a digital monitor, and recording readings.",
    boundaryOrAssessmentLabel: "Safety & Assessment:",
    boundaryOrAssessment:
      "Participants do not interpret readings or advise (doctors review them); take and record one reading correctly.",
    icon: "stethoscope",
  },
  {
    number: 4,
    title: "Practical 4: Blood Glucose Screening Awareness",
    skills:
      "Why screening matters, fasting vs. random tests, glucometer basics, hygiene, and safe sharps disposal.",
    boundaryOrAssessmentLabel: "Safety & Assessment:",
    boundaryOrAssessment:
      "Observation only — only doctors or authorized staff prick fingers or handle blood; explain steps and when to see a doctor.",
    icon: "droplet",
  },
];

export const CAMP_POINTS: { label: string; text: string }[] = [
  {
    label: "Allowed roles:",
    text: "Registering visitors, guiding queues, distributing leaflets, demonstrating handwashing, and recording approved information under supervision.",
  },
  {
    label: "Restricted actions:",
    text: "No diagnosing, prescribing or advising on treatment, or handling blood, needles, or sharps.",
  },
  {
    label: "Safeguards:",
    text: "Strict patient privacy, written parent/guardian consent, and named AFF supervision.",
  },
];

export const CERTIFICATION_REQUIREMENTS: CertificationRequirement[] = [
  { label: "Online classes", standard: "Attend at least 10 of 12 and complete homework" },
  { label: "Practical trainings", standard: "Attend all 4 and pass each skill check" },
  { label: "Medical camp", standard: "Attend and volunteer at least once" },
  { label: "Final quiz", standard: "Score at least 60%" },
];

export const SAFEGUARDING_SUMMARY: string[] = [
  "Parent/guardian consent plus student assent before enrolment.",
  "No unconsented recording of online classes.",
  "No private one-to-one adult-participant online contact.",
  "Female focal person for abuse, self-harm, or child-marriage concerns.",
];

export const PUBLIC_HELPLINES: HelplineItem[] = [
  { number: "999", label: "Emergency" },
  { number: "109", label: "Women & Children" },
  { number: "1098", label: "Child Helpline" },
];
```

### 2.2 `components/curriculum/CurriculumReveal.tsx` Contract

```tsx
"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface CurriculumRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export default function CurriculumReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: CurriculumRevealProps) {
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

### 2.3 Copy-Pasteable Tailwind Class Strings (`app/curriculum/page.tsx`)

- **Metadata export:**
  - `title: "Full Curriculum | HOPE — AFF Health Ambassador Programme"`
  - `description: "Educate and refer, never diagnose. Explore all 12 online classes, 4 doctor-supervised offline practicals, camp volunteering rules, certification standards, and safeguarding for HOPE by AFF."`
- **`<main>` wrapper:**
  `relative z-0 min-h-screen overflow-x-clip bg-[#FFF5F7] text-[#2B1B24]`
- **Inner container:**
  `mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-20 pb-14 md:pt-24 md:pb-16 lg:pb-20 space-y-5 md:space-y-6`
- **Hero `<h1>`:**
  `mt-4 font-serif text-[36px] sm:text-[44px] md:text-[50px] lg:text-[56px] font-bold leading-[1.06] tracking-[-0.02em] text-[#6D1036]`
- **Hero lead `<p>`:**
  `mt-3.5 max-w-[54ch] text-[15px] sm:text-[16px] leading-[1.6] text-[#4E3D45]`
- **Hero summary pill (`<li>`):**
  `inline-flex items-center rounded-full border border-[#F0D5DF] bg-[#FCEEF3] px-3.5 py-1.5 text-[13px] font-semibold text-[#5B1733]`
- **Hero pull-quote (`<blockquote>`):**
  `mt-5 max-w-[56ch] rounded-xl border border-[#F2DFE6] bg-[#FCF0F4] px-4 py-3.5 text-[14px] leading-[1.55] italic text-[#3F2A33]`
- **Shared editorial card surface:**
  `relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white p-5 sm:p-6 lg:p-7 shadow-[0_8px_28px_-14px_rgba(139,30,79,0.12)]`
- **Structure chip (`<div>` inside `<dl>`):**
  `flex items-center gap-2 rounded-xl border border-[#EFE0E6] bg-[#FFFBFC] px-3.5 py-2.5 text-[13.5px] font-semibold text-[#2B1B24]`
- **Timeline bar track:**
  `mt-4 flex w-full h-4 md:h-10 rounded-xl overflow-hidden bg-[#F9EDF1]` (with `aria-hidden="true"`, each segment `style={{ flexGrow: segment.minutes }}`)
- **Timeline `<dl>` legend:**
  `mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-5 md:gap-2.5 lg:gap-3`
- **12-Class `<ol>`:**
  `mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4 xl:gap-4 items-stretch`
- **Class card (`<article>` inside `<li>`):**
  `flex flex-col h-full min-h-[148px] rounded-[14px] border border-[#F0DCE4] bg-[#FFFBFC] p-4`
- **4-Practical grid (`<ol>`):**
  `mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4 lg:gap-5 items-stretch`
- **Practical card (`<article>` inside `<li>`):**
  `flex flex-col h-full min-h-[176px] rounded-[16px] border border-[#F0DCE4] bg-[#FFFBFC] p-5`
- **Bottom 2-card pair:**
  `grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6 items-stretch`
- **Bottom Safeguarding & CTA Bar:**
  `relative z-10 rounded-[20px] border border-[#EBC7D6] bg-[#FDF1F5] p-5 sm:p-6 lg:p-7 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between`
- **Helpline pill (`<a href="tel:...">`):**
  `inline-flex items-center gap-1.5 min-h-[48px] rounded-full border border-[#EBC7D6] bg-white px-4 py-2 text-[13.5px] font-bold text-[#6D1036] hover:bg-[#FCE8EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 focus-visible:relative focus-visible:z-20 transition-colors`
- **Dual CTA buttons:**
  - Primary: `<Button href="/#fees-and-seats" variant="primary" shape="rounded" size="md" className="min-h-[48px] px-6 justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2">` → `Enroll Now →`
  - Secondary: `<Button type="button" disabled variant="outline-burgundy" shape="rounded" size="md" className="min-h-[48px] px-6 justify-center" title="Syllabus PDF will be enabled prior to cohort launch">` → `Download Syllabus (PDF)`

---

## 3. Explicit Forbidden List

Flash worker **MUST NOT**:

1. **Do NOT** add any illustration, character art, photo, `<Image>`, or spot-image banner (strict **icon-only** page).
2. **Do NOT** install `lucide-react` or any other npm package (use minimal inline `<svg>` line icons with `aria-hidden="true"`).
3. **Do NOT** edit `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/about/page.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/NavbarShell.tsx`, `components/Hero.tsx`, or `components/Footer.tsx`.
4. **Do NOT** duplicate mobile/tablet/desktop DOM trees (`hidden md:block` duplicate content sections forbidden).
5. **Do NOT** put `overflow-hidden` on `<main>` or card ancestors (use `overflow-x-clip` on `<main>`; `overflow-hidden` allowed **only** on the decorative rounded timeline bar track).
6. **Do NOT** shrink any body text, pill, timeline label, card description, or activity line below `13px` on `<md` (or anywhere).
7. **Do NOT** render `[cite: 1]` / `[cite: 2]`, personal phone numbers, or email addresses.
8. **Do NOT** invent the truncated tail of line 83 in `finalized_curriculum.md`, pre-launch dates, venues, or link `Download Syllabus (PDF)` to a non-existent file.
9. **Do NOT** drop Practical 1–4 safety boundaries (snakebite immobilization, choking ratio/no peer thrusts/infant chest thrusts, no BP self-diagnosis, P4 observation-only / no finger-pricking).
10. **Do NOT** animate layout properties (`width`, `height`, `top`, `left`, `margin`) in `motion/react`.

---

## 4. Execution Micro-Tasks (Max 5)

### Task 1: Create `components/curriculum/curriculumData.ts`
- Write all typed interfaces and constants from §2.1 verbatim with concise comments.
- Confirm `TIMING_SEGMENTS` minutes sum to `45` and `percentLabel` sums to `100%`; confirm zero `[cite:]` markers, phone numbers, or emails.
- **Verify:** `npx.cmd tsc --noEmit` exits `0`.

### Task 2: Create `components/curriculum/CurriculumReveal.tsx`
- Write the `"use client"` GPU-only reveal leaf from §2.2 verbatim.
- Confirm `useReducedMotion()` renders a static `<div>`.
- **Verify:** `npx.cmd tsc --noEmit` exits `0`.

### Task 3: Create `app/curriculum/page.tsx`
- Build as a pure Server Component (no `"use client"` directive).
- Render all 7 sections semantically: Hero, Program Structure at a Glance, How Each 45-Minute Online Class Runs, 12 Online Theory Classes, 4 Offline Practical Trainings, Compulsory Medical Camp Volunteering + Certification & Support, and Bottom Safeguarding Helplines & CTA Bar.
- Implement inline SVG line icons (`w-4 h-4` or `w-5 h-5`, `strokeWidth="1.75"`, `aria-hidden="true"`).
- **Verify:** `npx.cmd tsc --noEmit` exits `0`.

### Task 4: Production Build Verification
- Run `npm run build` and verify `/curriculum` builds cleanly as a static route with zero errors.
- **Verify:** `npm run build` exits `0` and lists `○ /curriculum`.

### Task 5: Visual & Overflow Check Across 3 Viewports
- Open `/curriculum` and verify:
  1. **`390×844` (Mobile):** solid blush navbar clears hero with zero overlap, single-column cards, timeline bar renders sleek ribbon (`h-4`) with readable stacked `<dl>` legend below, all copy `>= 13px`, helpline pills & CTAs `min-h-[48px]`.
  2. **`768×1024` (Tablet):** 2-column 12-class grid (6×2), 2×2 practicals, proportional bar with `%` labels and 5-column aligned legend below with zero collisions, balanced camp/certification pair.
  3. **`1280×800` (Desktop):** 4-column 12-class grid (3×4) with aligned bottom `Activity:` baselines, 2×2 practicals, side-by-side bottom cards, single-row bottom helpline/CTA bar.
- **Verify:** `document.documentElement.scrollWidth <= document.documentElement.clientWidth` at all 3 viewports, zero broken assets, zero console errors, zero images/illustrations rendered.

---

## 5. Worker Handoff Block (Decision Gate)

**Stop and report a 3-line diff proposal instead of guessing** if any of the following conflicts arise:
1. `finalized_curriculum.md` needs the truncated ending on line 83 clarified (`helplines **999**, **109**, and **1098** verified per ...`).
2. You need to update `components/NavbarNav.tsx` (link `16-Week Journey` or add `Curriculum` → `/curriculum`) or `components/Hero.tsx` (`View Curriculum` → `/curriculum`).
3. A finalized syllabus PDF is added to `public/` and needs its exact filename wired to `Download Syllabus (PDF)`.

**3-Line Diff Proposal Format (use only if blocked):**
- `Conflict:` `<exact file path, line, or missing asset>`
- `Proposed change:` `<minimal 1-line edit>`
- `Impact:` `<routes/components affected>`
