# HOPE Programme — Tablet (`md`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Tablet (`768×1024` / `834×1194`) single-viewport 3-card stacked layout with a **left vertical S-ribbon & milestone dots**, matching the attached portrait tablet reference using a **single DOM tree** for cards and copy.  
> **Primary target file:** `components/Programme.tsx`  
> **Tailwind version:** `^3.4.19` (use standard Tailwind v3 utilities and arbitrary values only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Viewport Budget Math (`768×1024` and `834×1194`)

Constraint: The entire `Programme` section (fixed header clearance + eyebrow + `<h2>` + subtitle + all 3 stacked cards + bottom breathing room) must fit inside **one screen (`100svh`)** on portrait tablets without vertical clipping or scrolling.

#### Budget Table at `768×1024` (`100svh = 1024px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Section Top Padding (`SnapSection`) | `md:pt-[76px]` (`56px` header + `20px` clear gap) | `76` |
| Eyebrow Pill (`programme-badge`) | `py-1` (`8`) + `text-[11px] leading-4` (`16`) + `2px` border | `26` |
| Gap: Eyebrow → `<h2>` | `mb-3` | `12` |
| `<h2>` (`Three parts of the HOPE journey.`) | `md:text-[40px] leading-[1.08]` (1 line at `768px`) | `44` |
| Gap: `<h2>` → Subtitle | `mb-2.5` | `10` |
| Subtitle (`programme-subtitle`) | `md:text-[14px] leading-[1.45]` (1 line at `768px`) | `21` |
| Header Bottom Margin (`programme-header`) | `md:mb-8` | `32` |
| Ribbon Wrapper Top Padding | `md:pt-0` (horizontal desktop ribbon is `hidden lg:block`) | `0` |
| **Card 1** (`01 / LEARN`, `md:p-5`) | `20` top + `24` badge + `12` gap + `28` title + `8` `mb-2` + `40` (2-line desc `13.5×1.48×2`) + `12` `mb-3` + `26` tags + `20` bottom + `2` border | `192` |
| Gap: Card 1 → Card 2 | `md:gap-6` | `24` |
| **Card 2** (`02 / PRACTISE`, `md:p-5`) | Same compact internal rhythm | `192` |
| Gap: Card 2 → Card 3 | `md:gap-6` | `24` |
| **Card 3** (`03 / SERVE`, `md:p-5`) | Same compact internal rhythm | `192` |
| Section Bottom Padding (`SnapSection`) | `md:pb-6` | `24` |
| **Total Section Content + Padding Height** | `76 + 26 + 12 + 44 + 10 + 21 + 32 + 192 + 24 + 192 + 24 + 192 + 24` | **`869`** |
| **Vertical Slack inside `1024px`** | `1024 - 869` (balanced top/bottom via `md:min-h-[100svh]` + `justify-center`) | **`+155`** |

- **Worst-case 3-line description buffer:** Even if all 3 card descriptions wrap to 3 lines (`+20px × 3 = +60px`), total height = **`929px`**, leaving **`+95px` slack** inside `1024px`.

#### Budget Check at `834×1194` (`100svh = 1194px`)

- Total content + padding height: **`869px` – `929px`**
- Remaining vertical slack (vertically centered by `justify-center`): **`+265px` to `+325px`**

#### Horizontal Width & Left Ribbon Clearance at `768px`

- Section container (`sm:px-6` = `24px` left/right): **`720px`** inner width.
- Centered ribbon + cards composition (`md:max-w-[660px] md:mx-auto`):
  - Left vertical S-ribbon rail: **`68px`** wide (`absolute left-0 top-0 bottom-0`).
  - Stacked card column (`md:pl-[68px]`): **`592px`** wide (`660 - 68 = 592px`).
  - Left/right margin to `768px` viewport edges: `(768 - 660) / 2 =` **`54px`** on each side — balanced, clean, zero horizontal overflow.

---

### 1.2 Typography Scale & Line-Break Audit

Available header width at `768px` (`sm:px-6` = `48px` total padding): **`720px`**.

| Element | Copy Length | Class & Computed Width at `768px` | Line Count |
| --- | --- | --- | --- |
| `<h2>` (`programme-title`) | 32 chars (`Three parts of the HOPE journey.`) | `md:text-[40px] tracking-[-0.02em]` → `32 × 0.49 × 40 ≈ 627px` | **1 crisp line** (`+93px` spare) |
| Subtitle (`programme-subtitle`) | 95 chars (current repo copy) | `md:text-[14px] leading-[1.45]` → `95 × 0.47 × 14 ≈ 625px` | **1 crisp line** (`+95px` spare) |
| Card Title (`programme-card-title`) | `1. Learn 🩺 📖 💻` | `md:text-[23px] leading-tight` | **1 line** |
| Card Desc (`programme-card-desc`) | ~110–118 chars inside `~450px–552px` text width | `md:text-[13.5px] leading-[1.48]` | **2 lines** (max 3) |
| Card Tag Pills | 3 tags per card | `px-2.5 py-1 md:text-[11px]` | **1 horizontal row** |

---

### 1.3 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Stacking Context Trigger | Behavior & Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` (`components/HomepageBackdrop.tsx`) | `-z-10` | `fixed inset-0 -z-10` | Full-viewport ambient gradient behind section. |
| `<main>` (`components/SectionStage.tsx`) | `auto` (`isolate`) | `isolate` | Keeps backdrop inside `<main>`. |
| `<header>` (`components/Navbar.tsx`) | `z-50` | `fixed top-0 z-50 backdrop-blur-md` | Always floats above `#programme`. Height: `56px` (`h-14`). |
| Desktop Horizontal Ribbon (`hidden lg:block`) | `z-20` | `StaggerItem` (`motion.div` on `lg:`) | **Unchanged.** Shown only at `≥ 1024px`. |
| Tablet Vertical S-Ribbon (`hidden md:block lg:hidden`) | `z-10` | `absolute left-0 top-0 bottom-0 z-10 pointer-events-none` | Sits cleanly left of cards. HTML `<span>` dots stay **perfect circles** regardless of card height (no SVG oval distortion). |
| Card Stack Grid (`programme-grid`) | `relative z-10` | `relative z-10` | Cards render crisp at `x = 68px`, meeting the right edge of the horizontal connector lines cleanly. |
| Card Surface (`<article className="programme-card">`) | local | `backdrop-blur-sm` | Safe: card has no overhanging children escaping its border. |

**Important Stacking & Distortion Flag:**
- Use `preserveAspectRatio="none"` **only** on the vertical curved `<svg>` `<path>` stroke.
- Render the 3 milestone dots (`r=6.5` core + halo) and short horizontal connector ticks as **HTML `<span>` elements**, NOT inside the stretched SVG, so they remain **100% circular** across every portrait tablet aspect ratio (`768×1024`, `834×1194`, `820×1180`).
- Do **not** add `overflow-hidden` to any ancestor wrapping the ribbon or cards.

---

### 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Element | `base` (`< 768px`, Mobile) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `<SnapSection id="programme">` | `py-16 sm:py-20` | `md:min-h-[100svh] md:pt-[76px] md:pb-6` | `lg:min-h-0 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8` |
| `programme-header` | `mb-8 sm:mb-10` | `md:mb-8` | `lg:mb-6 xl:mb-8` |
| `programme-title` | `text-[32px] sm:text-[42px]` | `md:text-[40px]` | `lg:text-[40px] xl:text-[50px] 2xl:text-[54px]` |
| `programme-subtitle` | `text-[14px] sm:text-[15.5px]` | `md:text-[14px] md:leading-[1.45]` | `lg:text-[15px] xl:text-[17px] lg:leading-[1.5]` |
| Ribbon + Grid Wrapper | `relative pt-8` | `md:pt-0 md:max-w-[660px] md:mx-auto` | `lg:max-w-none lg:mx-0 lg:pt-12` |
| Desktop Horizontal Ribbon | `hidden` | `hidden` | `lg:block` (unchanged) |
| Tablet Vertical S-Ribbon | `hidden` | `md:block` (`absolute left-0 top-0 bottom-0 w-[68px]`) | `lg:hidden` |
| `programme-grid` | `grid-cols-1 gap-6` | `md:grid-cols-1 md:gap-6 md:pl-[68px]` | `lg:grid-cols-3 lg:gap-10 xl:gap-14 2xl:gap-16 lg:pl-0` |
| `programme-card` | `p-6` | `md:p-5` | `lg:p-6 xl:p-7 lg:min-h-[250px] xl:min-h-[280px]` |
| `programme-card-illu` | `w-16 h-16` | `md:w-[72px] md:h-[72px]` | `xl:w-[76px] xl:h-[76px]` |
| `programme-card-title` | `text-[22px] -mt-5 mb-2.5` | `md:text-[23px] md:-mt-8 md:mb-2` | `xl:text-[26px] xl:-mt-7 xl:mb-2.5` |
| `programme-card-desc` | `text-[13px] leading-[1.52] mb-4` | `md:text-[13.5px] md:leading-[1.48] md:mb-3` | `xl:text-[14.5px] xl:leading-[1.52] xl:mb-4` |
| `programme-card-wrap` offsets | none | none | `lg:mt-16` / `lg:mt-8 lg:mb-8` / `lg:mb-16` (unchanged) |

---

## 2. Explicit Notes & Decision Gates (Do Not Guess)

1. **Copy discrepancy between current repo and reference image:**
   - Current `components/Programme.tsx` says **`THE 16-WEEK EXPERIENCE`**, **`One 45-minute online class per week...`**, **`Class 8–9`**, **`Groups of 5`**, **`Free Gynae Consult`**, etc.
   - Attached tablet reference shows **`THE 12-WEEK EXPERIENCE`**, **`Alternate-week online classes...`**, **`Classes 8–9 & 10–12`**, **`Parent Preview`**, **`CPR Training Manikins`**, etc.
   - **Rule for Flash worker:** **DO NOT edit any copy or tag strings** in `JOURNEY_PARTS` or the section header during this layout task unless the user explicitly approves a separate copy-sync task.
2. **Illustrations:** Keep existing inline `<LearnMiniIllustration />`, `<PractiseMiniIllustration />`, and `<ServeMiniIllustration />` SVG components unchanged.
3. **Personal contact info rule:** Never introduce personal phone numbers or emails in any public UI copy.

---

## 3. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Duplicate `JOURNEY_PARTS` cards into separate tablet/desktop DOM trees.
- Edit any text copy, tag strings, SVG illustration internals, or `JOURNEY_PARTS` data fields.
- Modify `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/Hero.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/SnapSection.tsx`, `components/SectionStage.tsx`, or `components/StaggerItem.tsx`.
- Alter the desktop horizontal ribbon (`programme-ribbon`) SVG path, dots, or `motion.path` timing.
- Add `overflow-hidden` to any ancestor wrapping the ribbon or cards.
- Install, upgrade, or remove any npm package.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 4. Micro-Tasks (Execute Strictly in Order)

### Task 1 — Update `SnapSection` & Header Typography Classes in `components/Programme.tsx`

- **File:** `components/Programme.tsx`
- **Symbol:** `Programme`
- **Exact replacements:**
  1. `<SnapSection id="programme" ...>`:
     ```tsx
     className="programme-section bg-transparent py-16 sm:py-20 md:min-h-[100svh] md:pt-[76px] md:pb-6 lg:min-h-0 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8 flex flex-col justify-center"
     ```
  2. Header container (`<div className="programme-header ...">`):
     ```tsx
     className="programme-header text-center max-w-3xl mx-auto mb-8 sm:mb-10 md:mb-8 lg:mb-6 xl:mb-8"
     ```
  3. `<h2 className="programme-title ...">`:
     ```tsx
     className="programme-title font-serif font-bold text-[32px] sm:text-[42px] md:text-[40px] lg:text-[40px] xl:text-[50px] 2xl:text-[54px] text-[#7A103D] tracking-[-0.02em] leading-[1.08] mb-2.5 lg:mb-3"
     ```
  4. `<p className="programme-subtitle ...">`:
     ```tsx
     className="programme-subtitle text-[14px] sm:text-[15.5px] md:text-[14px] lg:text-[15px] xl:text-[17px] text-[#3B2E35] md:leading-[1.45] leading-[1.5]"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`. Visually confirm at `768×1024` that `<h2>` and subtitle each stay on **1 clean centered line**.

### Task 2 — Constrain Ribbon + Grid Wrapper & Add Tablet Left Vertical S-Ribbon

- **File:** `components/Programme.tsx`
- **Symbol:** `Programme`
- **Exact replacements:**
  1. Ribbon + Grid wrapper (`<div className="relative pt-8 lg:pt-12">`):
     ```tsx
     <div className="relative pt-8 md:pt-0 md:max-w-[660px] md:mx-auto lg:max-w-none lg:mx-0 lg:pt-12">
     ```
  2. Directly **after** the existing desktop ribbon `</StaggerItem>` and **before** `<div className="programme-grid ...">`, insert the tablet-only vertical S-ribbon:
     ```tsx
     {/* Tablet Vertical S-Ribbon & Perfectly Circular Milestone Dots (md only) */}
     <div
       className="pointer-events-none hidden md:block lg:hidden absolute left-0 top-0 bottom-0 w-[68px] z-10"
       aria-hidden="true"
     >
       {/* Stretched vertical S-curve connector line */}
       <svg
         viewBox="0 0 68 624"
         preserveAspectRatio="none"
         className="w-full h-full"
       >
         <path
           d="M 22 96 C 48 160, 12 248, 40 312 C 12 376, 48 464, 22 528"
           fill="none"
           stroke="#D89AB3"
           strokeWidth="2.5"
           strokeLinecap="round"
         />
       </svg>

       {/* Dot 1 + horizontal tick into Card 1 */}
       <span className="absolute left-[22px] right-0 top-[15.4%] -translate-y-1/2 h-[2px] bg-[#E8B8CB]" />
       <span className="absolute left-[22px] top-[15.4%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#F2D2DF]/80 flex items-center justify-center">
         <span className="w-3 h-3 rounded-full bg-[#931248]" />
       </span>

       {/* Dot 2 + horizontal tick into Card 2 (shifted slightly right on wave) */}
       <span className="absolute left-[40px] right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#E8B8CB]" />
       <span className="absolute left-[40px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#F2D2DF]/80 flex items-center justify-center">
         <span className="w-3 h-3 rounded-full bg-[#931248]" />
       </span>

       {/* Dot 3 + horizontal tick into Card 3 */}
       <span className="absolute left-[22px] right-0 top-[84.6%] -translate-y-1/2 h-[2px] bg-[#E8B8CB]" />
       <span className="absolute left-[22px] top-[84.6%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#F2D2DF]/80 flex items-center justify-center">
         <span className="w-3 h-3 rounded-full bg-[#931248]" />
       </span>
     </div>
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 3 — Apply Tablet Card Grid Padding & Compact Card Rhythm

- **File:** `components/Programme.tsx`
- **Symbol:** `Programme`
- **Exact replacements:**
  1. `<div className="programme-grid ...">`:
     ```tsx
     className="programme-grid relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 md:pl-[68px] lg:pl-0 lg:gap-10 xl:gap-14 2xl:gap-16 items-stretch"
     ```
  2. `<article className="programme-card ...">`:
     ```tsx
     className="programme-card bg-[#FFFDFD]/95 backdrop-blur-sm rounded-[20px] border border-[#F0D9E2] shadow-[0_14px_38px_-10px_rgba(122,16,61,0.10)] p-6 md:p-5 lg:p-6 xl:p-7 lg:min-h-[250px] xl:min-h-[280px] flex flex-col h-full text-left transition-colors duration-300 hover:border-[#DFB1C4]"
     ```
  3. `<div className="programme-card-illu ...">`:
     ```tsx
     className="programme-card-illu w-16 h-16 md:w-[72px] md:h-[72px] lg:w-16 lg:h-16 xl:w-[76px] xl:h-[76px] rounded-[14px] overflow-hidden border border-[#F2DCE5] bg-[#FDF1F5] shrink-0 shadow-xs"
     ```
  4. `<h3 className="programme-card-title ...">`:
     ```tsx
     className="programme-card-title font-serif font-bold text-[22px] md:text-[23px] lg:text-[22px] xl:text-[26px] text-[#7A103D] tracking-[-0.01em] leading-tight -mt-5 md:-mt-8 lg:-mt-5 xl:-mt-7 mb-2.5 md:mb-2 lg:mb-2.5 flex items-center gap-2 flex-wrap"
     ```
  5. `<p className="programme-card-desc ...">`:
     ```tsx
     className="programme-card-desc text-[13px] md:text-[13.5px] lg:text-[13px] xl:text-[14.5px] text-[#2F252B] leading-[1.52] md:leading-[1.48] lg:leading-[1.52] mb-4 md:mb-3 lg:mb-4 flex-1"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`. Visually confirm at `768×1024` that the 3 horizontal connector ticks align cleanly with the vertical midpoint of each card's left border and all 3 dots are perfectly circular.

### Task 4 — Full Automated & Multi-Viewport Verification

1. Run static checks:
   ```powershell
   npx tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/Programme.tsx`.
2. Inspect rendered `#programme` section at **3 exact viewports**:
   - **`768×1024` (portrait tablet):**
     - Entire section (eyebrow + `<h2>` + subtitle + all 3 cards + left S-ribbon) fits inside `1024px` height with zero vertical clipping.
     - `<h2>` and subtitle each render on 1 crisp centered line.
     - Left S-ribbon dots are **perfect circles** (`width === height`), not stretched ovals.
     - Zero horizontal overflow (`document.documentElement.scrollWidth === 768`).
   - **`834×1194` (iPad Air / Pro 11" portrait):**
     - Vertically centered inside `1194px` with balanced top/bottom breathing room.
     - Dots remain perfectly circular and aligned with each card's vertical center.
   - **`1280×800` (desktop):**
     - Tablet vertical S-ribbon is **hidden** (`lg:hidden`).
     - Desktop horizontal curved ribbon and 3 stepped cards (`lg:grid-cols-3`) render identically to before with zero regressions.
     - Zero horizontal overflow.

---

## 5. Handoff Prompt for Flash Worker

```text
Execute docs/plans/hope-programme-tablet-plan.md mechanically and ONLY touch components/Programme.tsx.

Rules:
1. Follow Tasks 1 through 4 strictly in order, copying every Tailwind class string and SVG markup verbatim.
2. Do NOT edit any copy/text/tag strings, do NOT modify mini-illustration SVGs, do NOT alter the desktop horizontal ribbon, do NOT install packages, and do NOT duplicate JOURNEY_PARTS cards.
3. Run the verification check after each task.
4. If any class fails to match, TypeScript fails, or a visual check violates the bounds in §1.1 (e.g., total height > 1024px at 768×1024, stretched oval dots, misaligned horizontal ticks, or desktop regression), STOP immediately and report the exact blocker (viewport, measured value, and offending element) instead of guessing.
```
