# HOPE Curriculum — Smartphone (`base` / `< 768px`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Smartphone (`360×800`, `390×844`, `430×932`) single-viewport layout with **3 compact horizontal phase cards**, the **left vertical colored dot-and-arrow connector rail**, and the **centered bottom CTA**, matching the attached mobile reference using a **single DOM tree**.  
> **Primary target files:** `components/Curriculum.tsx`, `components/CurriculumCard.tsx`  
> **Depends on / Compatible with:** `docs/plans/hope-curriculum-tablet-plan.md` (shares the exact same single-DOM rail and card structure across mobile & tablet, preserving `md:` and `lg:` verbatim)  
> **Tailwind version:** `^3.4.19` (standard Tailwind v3 utilities and arbitrary values only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)

Constraint: The entire `Curriculum` section (fixed header clearance + eyebrow + `<h2>` + subtitle + all 3 horizontal phase cards + left connector rail + centered bottom CTA & caption + bottom padding) must fit inside **one portrait smartphone screen (`100svh`)**.

#### Budget Table at `390×844` (`100svh = 844px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Section Top Padding (`SnapSection`) | `pt-[64px]` (`56px` header + `8px` clear gap) | `64` |
| Eyebrow Pill (`curriculum-badge`) | `py-0.5` (`4`) + `text-[9.5px] leading-4` (`16`) + `2px` border | `22` |
| Gap: Eyebrow → `<h2>` | `mb-1.5` | `6` |
| `<h2>` (2 exact centered lines) | `text-[26px] leading-[1.08]` × 2 lines (`<br className="sm:hidden" />`) | `57` |
| Gap: `<h2>` → Subtitle | `mb-1.5` | `6` |
| Subtitle (2 centered lines) | `text-[11.5px] leading-[1.35]` × 2 lines | `32` |
| Header Bottom Margin (`curriculum-header`) | `mb-3.5` | `14` |
| **Card 1** (`PHASE 01`, coral, horizontal) | `26` band + `8` top + `19` title (`15px`) + `4` `mb-1` + `54` bullets (`10px leading-[1.3]`) + `6` `mb-1.5` + `20` tag + `8` bottom + `4` border (`border-[2px]`) | `149`–`152` |
| Gap: Card 1 → Card 2 | `gap-3` (`12px`) | `12` |
| **Card 2** (`PHASE 02`, teal, horizontal) | Same compact horizontal rhythm | `149`–`152` |
| Gap: Card 2 → Card 3 | `gap-3` (`12px`) | `12` |
| **Card 3** (`PHASE 03`, burgundy, horizontal) | Same compact horizontal rhythm | `149`–`152` |
| Grid Bottom Margin (`curriculum-grid`) | `mb-3.5` | `14` |
| Footer CTA Area (`curriculum-footer`, centered) | `8` top pad + `40` pill CTA + `6` `mt-1.5` + `28` 2-line caption | `82` |
| Section Bottom Padding (`SnapSection`) | `pb-3` | `12` |
| **Total Section Height** | `64 + 22 + 6 + 57 + 6 + 32 + 14 + (152 × 3) + (12 × 2) + 14 + 82 + 12` | **`789`** |
| **Vertical Slack inside `844px`** | `844 - 789` (centered via `min-h-[100svh]` + `justify-center`) | **`+55`** |

#### Multi-Phone Viewport Check

| Viewport | Height (`100svh`) | Estimated Content + Padding | Remaining Vertical Slack |
| --- | ---: | ---: | ---: |
| **`360×800`** (compact Android) | `800px` | `~789px` | **`+11px`** (fits single screen) |
| **`390×844`** (iPhone 13/14/15) | `844px` | `~789px` | **`+55px`** (balanced) |
| **`430×932`** (iPhone Pro Max) | `932px` | `~789px` | **`+143px`** (centered) |

#### Horizontal Width & Top-Band Clearance Check at `390px` (and `360px`)

- Container padding (`px-3 sm:px-6 lg:px-8`): `24px` total → **`366px`** inner width at `390px` (**`336px`** at `360px`).
- Left vertical connector rail: `w-[28px] md:w-[48px]` (`pl-[28px] md:pl-[48px] lg:pl-0`) → **`338px`** card outer width at `390px` (**`308px`** at `360px`).
- Card interior width (below `26px` band): `338 - 4 (border) - 24 (px-3) - 44 (w-11 icon) - 10 (gap-2.5) =` **`256px`** bullet text width.
- Top band (`h-[26px]`):
  - `PHASE 01: HEALTH FOUNDATIONS` (`text-[8.5px] uppercase tracking-[0.04em]` at `left-[66px]` ≈ `143px` wide → ends at `209px`).
  - `Classes 1–4` pill badge (`px-2 py-0.5 text-[9px]` ≈ `68px` wide → right-aligned inside `338px`, starts at `258px`).
  - Clear gap between label & pill: **`49px`** at `390px` (**`+19px`** clear at `360px` — **zero collision**).

---

### 1.2 Typography Scale & Line-Break Audit at `390px`

| Element | Target Line Count | Class & Computed Fit |
| --- | --- | --- |
| Eyebrow Pill (`curriculum-badge`) | 1 line | `px-2.5 py-0.5 text-[9.5px] tracking-[0.05em]` |
| `<h2>` (`curriculum-title`) | **2 exact lines**: `The 16-Week Curriculum` / `at a Glance` | `text-[26px] leading-[1.08]` + `<br className="sm:hidden" />` |
| Subtitle (`curriculum-subtitle`) | **2 centered lines** | `text-[11.5px] leading-[1.35] max-w-[330px] mx-auto sm:max-w-none` |
| Phase Strip Label (`curriculum-card-phase`) | 1 line inside `26px` colored top band | `text-[8.5px] tracking-[0.04em] absolute top-[8px] left-[66px]` |
| Card Title (`curriculum-card-title`) | 1 line | `text-[15px] leading-tight mb-1` |
| Card Bullets (`curriculum-card-list li`) | 1–2 compact lines each inside `256px` | `text-[10px] leading-[1.3] space-y-0.5 mb-1.5` |
| Bottom Pill Tag (`curriculum-card-tag`) | 1 compact pill | `px-2 py-0.5 text-[9.5px]` |
| Footer CTA Button | 1 line pill | `px-5 py-2.5 text-[13.5px]` |
| Footer Caption | 2 centered lines | `text-[11px] leading-[1.35] max-w-[300px]` |

---

### 1.3 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Visibility on Mobile (`< 768px`) | Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` | `-z-10` | visible | Full-viewport ambient gradient |
| `<main>` (`SectionStage`) | `auto` (`isolate`) | visible | Keeps backdrop isolated behind sections |
| `<header>` (`Navbar`) | `z-50` | visible | Fixed `h-14` (`56px`) |
| Vertical Connector Rail (`flex lg:hidden`) | `z-10` | **visible** (`w-[28px]`, `left-[10px]` dot axis) | Uses HTML/CSS dots + inline chevron SVGs → **100% circular dots** |
| Desktop Horizontal Arrows (`hidden lg:flex`) | `z-10` | `hidden` | Shown only at `≥ 1024px` |
| Card Grid (`curriculum-grid`) | `relative z-10` | visible (`pl-[28px]`) | Cards meet the right edge of horizontal connector arrows |
| `curriculum-card-phase` | `z-10 lg:static` | `absolute top-[8px] left-[66px]` | Single DOM `<span>` positioned inside top band on `<lg`, returns to `lg:static` on desktop |
| Footer Right (PDF + Certificate) | — | **`hidden`** (`hidden lg:flex`) | Matches **both** mobile & tablet references; visible on desktop `lg:` |

---

### 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Element | `base` (`< 640px`, Smartphone) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `<SnapSection id="journey">` | `min-h-[100svh] pt-[64px] pb-3` | `md:pt-[72px] md:pb-5` | `lg:min-h-0 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8` |
| Inner Container Padding | `px-3 sm:px-6` | `sm:px-6` | `lg:px-8` |
| `curriculum-header` | `mb-3.5 sm:mb-6` | `md:mb-6` | `lg:mb-5 xl:mb-8` |
| `curriculum-title` | `text-[26px] sm:text-[38px]` (`<br className="sm:hidden" />`) | `md:text-[36px]` | `lg:text-[34px] xl:text-[42px] 2xl:text-[48px]` |
| `curriculum-subtitle` | `text-[11.5px] leading-[1.35] max-w-[330px] mx-auto` | `sm:max-w-none md:text-[13.5px] md:leading-[1.42]` | `lg:text-[14px] xl:text-[15.5px] lg:leading-[1.5]` |
| `curriculum-grid` | `grid-cols-1 gap-3 pl-[28px] mb-3.5` | `md:max-w-[660px] md:mx-auto md:pl-[48px] md:gap-5 md:mb-5` | `lg:max-w-none lg:mx-0 lg:pl-0 lg:grid-cols-3 lg:gap-4 xl:gap-6 lg:mb-5 xl:mb-8` |
| Vertical Connector Rail | `flex w-[28px]` (dot axis `left-[10px]`) | `md:w-[48px]` (dot axis `md:left-[18px]`) | `lg:hidden` |
| `curriculum-card` | `rounded-[14px] border-[2px] max-w-none` | `md:rounded-[18px] md:border-[2px]` | `lg:max-w-[420px] lg:border-[3px]` |
| `curriculum-card-band` | `h-[26px] flex items-center justify-end px-2.5` | `md:h-[36px] md:px-4` | `lg:h-[52px] xl:h-[58px] lg:block lg:px-0` |
| `Weeks` Badge | `static px-2 py-0.5 text-[9px]` | `md:px-2.5 md:py-0.5 md:text-[11px]` | `lg:absolute lg:top-2.5 lg:right-3 xl:top-3 xl:right-3.5 xl:px-3 xl:py-1 xl:text-[11.5px]` |
| Icon + Body Wrapper | `flex-row items-center gap-2.5 px-3 py-2` | `md:gap-5 md:px-5 md:py-3.5` | `lg:flex-col lg:items-stretch lg:gap-0 lg:px-0 lg:py-0` |
| `curriculum-card-icon` | `w-11 h-11` (`svg` `w-5 h-5`) | `md:w-[68px] md:h-[68px]` | `lg:w-14 lg:h-14 xl:w-16 xl:h-16` |
| `curriculum-card-phase` | `absolute top-[8px] left-[66px] text-[8.5px]` | `md:top-[11px] md:left-[108px] md:text-[10px]` | `lg:static lg:mb-1 lg:text-[10.5px] xl:text-[11px]` |
| `curriculum-card-title` | `text-[15px] mb-1` | `md:text-[19px] md:mb-2` | `lg:text-[18px] xl:text-[20.5px] lg:mb-3 xl:mb-3.5` |
| `curriculum-card-list` | `space-y-0.5 mb-1.5` (`text-[10px] leading-[1.3]`) | `md:space-y-1 md:mb-2.5 md:text-[12.5px] md:leading-[1.4]` | `lg:space-y-1.5 xl:space-y-2 lg:mb-4 xl:mb-5 xl:text-[13.5px] lg:leading-[1.45]` |
| `curriculum-card-tag` | `px-2 py-0.5 text-[9.5px]` | `md:px-2.5 md:text-[11px]` | `lg:px-3 lg:py-1 lg:text-[11.5px] xl:text-[12px]` |
| Footer Right (PDF + Cert) | **`hidden`** | **`hidden`** | **`lg:flex`** |

---

## 2. Explicit Notes & Decision Gates (Do Not Guess)

1. **Copy discrepancy between current repo and reference image:**
   - Current repo uses **`THE 16-WEEK JOURNEY`**, **`Classes 1–4` / `5–8` / `9–12`**, **`Explore Full 16-Week Curriculum`**, etc.
   - Attached mobile reference shows **`THE 12-WEEK JOURNEY`**, **`Weeks 1–4` / `5–8` / `9–12`**, **`Explore Full 12-Week Curriculum`**, etc.
   - **Rule for Flash worker:** **DO NOT change any copy, bullets, or PDF URL** during this layout task.
2. **PDF Download + Mini Certificate Block:** Hidden on both mobile and tablet (`hidden lg:flex`) to match both reference images and preserve single-viewport (`100svh`) fit. Stays 100% visible on desktop (`lg:`).
3. **Personal contact info rule:** Never introduce personal phone numbers or emails in any public UI copy.

---

## 3. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Duplicate `CurriculumCard` instances or duplicate the `{phase}` text node into separate mobile/tablet/desktop DOM trees.
- Edit any text copy, bullet strings, theme colors, icon SVG paths, or PDF URL.
- Modify `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/Hero.tsx`, `components/Programme.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/SnapSection.tsx`, `components/SectionStage.tsx`, or `components/StaggerItem.tsx`.
- Alter desktop horizontal arrows (`hidden lg:flex`) or `StaggerItem` presets.
- Install, upgrade, or remove any npm package.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 4. Micro-Tasks (Execute Strictly in Order)

> **Prerequisite check:** This plan supersedes `md:`/`base` classes cleanly and preserves **every** desktop (`lg:`) and tablet (`md:`) layout rule from `hope-curriculum-tablet-plan.md`. Read both target files before editing to match exact surrounding lines.

### Task 1 — Update `components/CurriculumCard.tsx` for Mobile + Tablet Horizontal Card (Single DOM)

- **File:** `components/CurriculumCard.tsx`
- **Symbol:** `CurriculumCard`
- **Exact replacement** of the returned JSX inside `CurriculumCard`:
  ```tsx
  return (
    <div
      className={`curriculum-card relative bg-white rounded-[14px] md:rounded-[18px] border-[2px] lg:border-[3px] overflow-hidden shadow-[0_12px_32px_rgba(147,18,72,0.07)] flex flex-col transition-all duration-300 ${styles.cardBorder} w-full h-full max-w-none lg:max-w-[420px]`}
    >
      {/* Solid edge-to-edge colored top header band */}
      <div
        className={`curriculum-card-band relative w-full h-[26px] md:h-[36px] lg:h-[52px] xl:h-[58px] shrink-0 flex items-center justify-end px-2.5 md:px-4 lg:block lg:px-0 ${styles.headerBg}`}
      >
        <span
          className={`static lg:absolute lg:top-2.5 lg:right-3 xl:top-3 xl:right-3.5 px-2 md:px-2.5 xl:px-3 py-0.5 xl:py-1 rounded-full text-[9px] md:text-[11px] xl:text-[11.5px] font-semibold shadow-xs ${styles.badgeBg}`}
        >
          {weeks}
        </span>
      </div>

      {/* Content wrapper: horizontal [Icon | Body] on base/md, vertical on lg */}
      <div className="flex flex-row items-center gap-2.5 md:gap-5 px-3 py-2 md:px-5 md:py-3.5 lg:flex-col lg:items-stretch lg:gap-0 lg:px-0 lg:py-0 flex-1">
        {/* Icon circle: left column on base/md, straddles band seam on lg */}
        <div className="curriculum-card-icon-wrap relative z-10 flex justify-center mt-0 lg:-mt-7 xl:-mt-8 shrink-0">
          <div
            className={`curriculum-card-icon w-11 h-11 md:w-[68px] md:h-[68px] lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-full flex items-center justify-center shadow-xs ${styles.iconBg}`}
          >
            {icon}
          </div>
        </div>

        {/* Left-aligned card body */}
        <div className="curriculum-card-body flex flex-col flex-1 p-0 lg:px-5 lg:pt-3 lg:pb-4 xl:px-6 xl:pt-4 xl:pb-5 text-left min-w-0">
          <span
            className={`curriculum-card-phase text-[8.5px] md:text-[10px] lg:text-[10.5px] xl:text-[11px] font-bold tracking-[0.04em] md:tracking-[0.05em] lg:tracking-[0.04em] uppercase mb-0 absolute top-[8px] left-[66px] md:top-[11px] md:left-[108px] z-10 lg:static lg:mb-1 ${styles.phaseColor}`}
          >
            {phase}
          </span>

          <h3 className="curriculum-card-title font-sans font-bold text-[15px] md:text-[19px] lg:text-[18px] xl:text-[20.5px] text-[#1F1A24] tracking-[-0.01em] leading-tight mb-1 md:mb-2 lg:mb-3 xl:mb-3.5">
            {title}
          </h3>

          <ul className="curriculum-card-list space-y-0.5 md:space-y-1 lg:space-y-1.5 xl:space-y-2 mb-1.5 md:mb-2.5 lg:mb-4 xl:mb-5">
            {bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start text-[10px] md:text-[12.5px] xl:text-[13.5px] text-[#352A31] leading-[1.3] md:leading-[1.4] lg:leading-[1.45]"
              >
                <span
                  className={`inline-block w-1 h-1 md:w-1.5 md:h-1.5 rounded-full mt-[5px] md:mt-[7px] mr-1.5 md:mr-2 shrink-0 ${styles.bulletDot}`}
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Compact inline pill tag */}
          <div
            className={`curriculum-card-tag mt-auto self-start inline-flex items-center gap-1 md:gap-1.5 rounded-full px-2 md:px-2.5 lg:px-3 py-0.5 lg:py-1 text-[9.5px] md:text-[11px] lg:text-[11.5px] xl:text-[12px] font-medium ${styles.tagBg}`}
          >
            <span>{bottomTag}</span>
          </div>
        </div>
      </div>
    </div>
  );
  ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 2 — Update Section Padding, Header & Grid Classes in `components/Curriculum.tsx`

- **File:** `components/Curriculum.tsx`
- **Symbol:** `Curriculum`
- **Exact replacements:**
  1. `<SnapSection id="journey" ...>`:
     ```tsx
     className="curriculum-section bg-transparent min-h-[100svh] pt-[64px] pb-3 sm:py-16 md:pt-[72px] md:pb-5 lg:min-h-0 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8"
     ```
  2. Inner container (`<div className="relative max-w-[1440px] ...">`):
     ```tsx
     className="relative max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 w-full"
     ```
  3. Header container (`<div className="curriculum-header ...">`):
     ```tsx
     className="curriculum-header text-center max-w-3xl mx-auto mb-3.5 sm:mb-6 lg:mb-5 xl:mb-8"
     ```
  4. Pill badge (`<div className="curriculum-badge ...">`):
     ```tsx
     className="curriculum-badge inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#FFF0F5] border border-[#F2C4D8] text-[#8E1245] font-semibold text-[9.5px] sm:text-[11px] xl:text-xs tracking-[0.05em] uppercase mb-1.5 sm:mb-2.5 xl:mb-3 shadow-[0_2px_8px_rgba(147,18,72,0.06)]"
     ```
  5. `<h2 className="curriculum-title ...">` (locks exact 2-line break on `<sm`):
     ```tsx
     <h2 className="curriculum-title font-serif font-bold text-[26px] sm:text-[38px] md:text-[36px] lg:text-[34px] xl:text-[42px] 2xl:text-[48px] text-[#1F1A24] tracking-[-0.02em] leading-[1.08] mb-1.5 sm:mb-2">
       The 16-Week Curriculum <br className="sm:hidden" />
       <span className="text-[#8E1245]">at a Glance</span>
     </h2>
     ```
  6. `<p className="curriculum-subtitle ...">`:
     ```tsx
     className="curriculum-subtitle text-[11.5px] sm:text-[15px] md:text-[13.5px] lg:text-[14px] xl:text-[15.5px] text-[#5C4B53] leading-[1.35] sm:leading-[1.5] md:leading-[1.42] lg:leading-[1.5] max-w-[330px] mx-auto sm:max-w-none"
     ```
  7. Grid container (`<div className="curriculum-grid ...">`):
     ```tsx
     className="curriculum-grid grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-5 lg:gap-4 xl:gap-6 items-stretch justify-items-center relative mb-3.5 md:mb-5 lg:mb-5 xl:mb-8 pl-[28px] md:max-w-[660px] md:mx-auto md:pl-[48px] lg:max-w-none lg:mx-0 lg:pl-0"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 3 — Make Vertical Colored Connector Rail Visible on Mobile & Tablet (`flex lg:hidden`)

- **File:** `components/Curriculum.tsx`
- **Symbol:** `Curriculum`
- **Exact block** (if already added from tablet plan, **replace** it with this responsive mobile+tablet version; otherwise **insert** as the first child inside `<div className="curriculum-grid ...">`):
  ```tsx
  {/* Mobile & Tablet Vertical Connector Rail: colored dots + horizontal ticks + downward chevrons (< lg) */}
  <div
    className="pointer-events-none flex lg:hidden absolute left-0 top-0 bottom-0 w-[28px] md:w-[48px] flex-col z-10"
    aria-hidden="true"
  >
    {/* Segment 1: Coral (Card 1 center → downward to Card 2 top) */}
    <div className="relative flex-1">
      <span className="absolute left-[10px] md:left-[18px] right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#E69495]" />
      <span className="absolute left-[10px] md:left-[18px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-[#E69495] ring-[3px] md:ring-4 ring-[#F4DBDB]/70" />
      <span className="absolute left-[10px] md:left-[18px] -translate-x-1/2 top-1/2 -bottom-[8px] md:-bottom-[14px] w-[2px] bg-[#E69495]" />
      <svg
        className="w-2.5 h-2.5 md:w-3 md:h-3 text-[#C26A6C] absolute left-[10px] md:left-[18px] -translate-x-1/2 -bottom-[11px] md:-bottom-[18px]"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 4.5L6 8.5L9.5 4.5" />
      </svg>
    </div>

    {/* Segment 2: Teal (Card 2 center → downward to Card 3 top) */}
    <div className="relative flex-1 mt-3 md:mt-5">
      <span className="absolute left-[10px] md:left-[18px] right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#7BAAB0]" />
      <svg
        className="w-2.5 h-2.5 md:w-3 md:h-3 text-[#4A868B] absolute right-[1px] md:right-[2px] top-1/2 -translate-y-1/2"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 2.5L8.5 6L4.5 9.5" />
      </svg>
      <span className="absolute left-[10px] md:left-[18px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-[#7BAAB0] ring-[3px] md:ring-4 ring-[#D7EAEB]/80" />
      <span className="absolute left-[10px] md:left-[18px] -translate-x-1/2 top-1/2 -bottom-[8px] md:-bottom-[14px] w-[2px] bg-[#7BAAB0]" />
      <svg
        className="w-2.5 h-2.5 md:w-3 md:h-3 text-[#4A868B] absolute left-[10px] md:left-[18px] -translate-x-1/2 -bottom-[11px] md:-bottom-[18px]"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 4.5L6 8.5L9.5 4.5" />
      </svg>
    </div>

    {/* Segment 3: Burgundy (Card 3 center → Card 3 left border) */}
    <div className="relative flex-1 mt-3 md:mt-5">
      <span className="absolute left-[10px] md:left-[18px] right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#C97B9D]" />
      <svg
        className="w-2.5 h-2.5 md:w-3 md:h-3 text-[#8E3C60] absolute right-[1px] md:right-[2px] top-1/2 -translate-y-1/2"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 2.5L8.5 6L4.5 9.5" />
      </svg>
      <span className="absolute left-[10px] md:left-[18px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-[#C97B9D] ring-[3px] md:ring-4 ring-[#ECD7E1]/80" />
    </div>
  </div>
  ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 4 — Compact Mobile Footer CTA & Hide PDF/Certificate Below `lg:`

- **File:** `components/Curriculum.tsx`
- **Symbol:** `Curriculum`
- **Exact replacements:**
  1. Footer wrapper (`<div className="curriculum-footer ...">`):
     ```tsx
     className="curriculum-footer flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-4 lg:gap-6 pt-2 md:pt-3 xl:pt-4 border-t border-[#F2DCE5]/60 max-w-6xl mx-auto"
     ```
  2. Footer CTA button (`className` prop on `<Button>`):
     ```tsx
     className="bg-[#931248] hover:bg-[#7A0E3B] shadow-[0_10px_28px_rgba(147,18,72,0.26)] text-[13.5px] sm:text-base md:text-[15px] lg:text-base xl:text-lg px-5 py-2.5 md:px-7 md:py-2.5 lg:px-6 lg:py-3 xl:px-8 xl:py-3.5"
     ```
  3. Footer caption `<p>`:
     ```tsx
     className="text-[11px] sm:text-[13px] md:text-[13.5px] text-[#6E5B65] leading-[1.35] mt-1.5 md:mt-2 max-w-[300px] sm:max-w-md"
     ```
  4. Right PDF Download + Mini Certificate wrapper:
     ```tsx
     className="hidden lg:flex flex-col sm:flex-row items-center gap-4 xl:gap-6"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 5 — Full Automated & Multi-Viewport Verification

1. Run static checks:
   ```powershell
   npx tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/Curriculum.tsx` and `components/CurriculumCard.tsx`.
2. Inspect rendered `#journey` section at **4 exact viewports**:
   - **`360×800` (compact Android):** zero collision between `PHASE 01` label and `Classes 1–4` pill in top band, zero horizontal overflow (`scrollWidth === 360`), fits inside single viewport.
   - **`390×844` (iPhone 13/14/15):**
     - `<h2>` renders on **2 exact centered lines**: `The 16-Week Curriculum` / `at a Glance`.
     - All 3 horizontal phase cards + left vertical dot-and-arrow rail + centered CTA + caption fit inside `844px` height with zero vertical clipping.
     - All 3 colored dots are **perfect circles** (`width === height`).
     - Zero horizontal overflow (`document.documentElement.scrollWidth === 390`).
   - **`768×1024` (portrait tablet):** matches `hope-curriculum-tablet-plan.md` layout cleanly.
   - **`1280×800` (desktop):** vertical rail is hidden (`lg:hidden`), 3-column vertical cards + horizontal arrows + PDF link + mini certificate are all visible with zero regressions.

---

## 5. Handoff Prompt for Flash Worker

```text
Execute docs/plans/hope-curriculum-mobile-plan.md mechanically and ONLY touch components/CurriculumCard.tsx and components/Curriculum.tsx.

Rules:
1. Follow Tasks 1 through 5 strictly in order, copying every Tailwind class string and JSX block verbatim.
2. Do NOT edit copy/text/bullets/PDF URL, do NOT duplicate CurriculumCard or {phase} text nodes, do NOT alter desktop arrows or StaggerItem presets, and do NOT install packages.
3. Run the verification check after each task.
4. If any class fails to match, TypeScript fails, or a visual check violates the bounds in §1.1 (e.g., total height > 844px at 390×844, top-band PHASE label overlapping Weeks pill at 360px, oval dots, or tablet/desktop regression), STOP immediately and report the exact blocker (viewport, measured value, and offending element) instead of guessing.
```
