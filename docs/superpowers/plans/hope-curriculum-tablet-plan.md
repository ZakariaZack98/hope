# HOPE Curriculum — Tablet (`md`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Tablet (`768×1024` / `834×1194`) single-viewport layout with **3 horizontally-arranged stacked phase cards**, a **left vertical colored dot-and-arrow connector rail**, and a **centered bottom CTA**, matching the attached portrait tablet reference using a **single DOM tree**.  
> **Primary target files:** `components/Curriculum.tsx`, `components/CurriculumCard.tsx`  
> **Tailwind version:** `^3.4.19` (standard Tailwind v3 utilities and arbitrary values only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Viewport Budget Math (`768×1024` and `834×1194`)

Constraint: The entire `Curriculum` section (fixed header clearance + eyebrow + `<h2>` + subtitle + all 3 horizontal phase cards + centered bottom CTA & caption + bottom breathing room) must fit inside **one screen (`100svh`)** on portrait tablets without vertical clipping or scrolling.

#### Budget Table at `768×1024` (`100svh = 1024px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Section Top Padding (`SnapSection`) | `md:pt-[72px]` (`56px` header + `16px` clear gap) | `72` |
| Eyebrow Pill (`curriculum-badge`) | `py-1` (`8`) + `text-[11px] leading-4` (`16`) + `2px` border | `26` |
| Gap: Eyebrow → `<h2>` | `mb-2.5` | `10` |
| `<h2>` (`The 16-Week Curriculum at a Glance`) | `md:text-[36px] leading-[1.08]` (1 single line!) | `39` |
| Gap: `<h2>` → Subtitle | `mb-2` | `8` |
| Subtitle (2 centered lines) | `md:text-[13.5px] leading-[1.42]` × 2 lines | `39` |
| Header Bottom Margin (`curriculum-header`) | `md:mb-6` | `24` |
| **Card 1** (`PHASE 01`, coral, horizontal) | `36` header band + `148` body (`14` top + `24` title + `8` `mb-2` + `56` 3× single-line bullets + `10` `mb-2.5` + `24` tag + `14` bottom) + `4` border (`md:border-[2px]`) | `188` |
| Gap: Card 1 → Card 2 | `md:gap-5` | `20` |
| **Card 2** (`PHASE 02`, teal, horizontal) | Same compact horizontal rhythm | `188` |
| Gap: Card 2 → Card 3 | `md:gap-5` | `20` |
| **Card 3** (`PHASE 03`, burgundy, horizontal) | Same compact horizontal rhythm | `188` |
| Grid Bottom Margin (`curriculum-grid`) | `md:mb-5` | `20` |
| Footer CTA Area (`curriculum-footer`, centered) | `12` top pad + `46` pill CTA + `8` `mt-2` + `34` 2-line caption | `100` |
| Section Bottom Padding (`SnapSection`) | `md:pb-5` | `20` |
| **Total Section Content + Padding Height** | `72 + 26 + 10 + 39 + 8 + 39 + 24 + 188 + 20 + 188 + 20 + 188 + 20 + 100 + 20` | **`962`** |
| **Vertical Slack inside `1024px`** | `1024 - 962` (centered via `md:min-h-[100svh]` + `justify-center`) | **`+62`** |

#### Budget Check at `834×1194` (iPad Air / Pro 11" portrait)

- Total content + padding height: **`962px`**
- Remaining vertical slack (centered via `justify-center`): **`+232px`** (~`116px` top/bottom breathing room)

#### Horizontal Width & Bullet Line-Wrap Check at `768px`

- Inner container width (`sm:px-6` = `48px` total): **`720px`**.
- Centered connector rail + cards wrapper (`md:max-w-[660px] md:mx-auto`):
  - Left vertical connector rail: **`48px`** (`md:pl-[48px]`).
  - Card outer width: `660 - 48 =` **`612px`**.
  - Card body text width: `612 - 4 (border) - 40 (px-5) - 68 (icon) - 20 (gap-5) =` **`480px`**.
- Longest bullet (`"Classes 1–4: Ethics, puberty, menstrual health & nutrition"`, 58 chars):
  - At `md:text-[12.5px]`, `58 × 0.47 × 12.5 ≈ 341px` → fits comfortably on **1 single line** inside `480px` (`+139px` spare).
- Horizontal margin to `768px` viewport edges: `(768 - 660) / 2 =` **`54px`** on each side. Zero horizontal overflow.

---

### 1.2 Typography Scale & Line-Break Audit at `768px`

| Element | Copy Length | Class & Computed Width | Line Count |
| --- | --- | --- | --- |
| `<h2>` (`curriculum-title`) | 34 chars (`The 16-Week Curriculum at a Glance`) | `md:text-[36px] tracking-[-0.02em]` → `34 × 0.49 × 36 ≈ 600px` | **1 crisp line** (`+120px` spare inside `720px`) |
| Subtitle (`curriculum-subtitle`) | 2 lines (has `<br className="hidden sm:inline" />`) | `md:text-[13.5px] leading-[1.42]` | **2 crisp lines** |
| Phase Strip Label (`curriculum-card-phase`) | ~28 chars uppercase | `md:text-[10px] tracking-[0.05em]` inside `36px` top band | **1 line** |
| Card Title (`curriculum-card-title`) | ~26 chars | `md:text-[19px] leading-tight` | **1 line** |
| Card Bullets (`curriculum-card-list li`) | max 58 chars inside `480px` | `md:text-[12.5px] leading-[1.4]` | **1 line each** |
| Bottom Pill Tag (`curriculum-card-tag`) | ~36 chars | `md:text-[11px] px-2.5 py-0.5` | **1 pill** |

---

### 1.3 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Stacking Context Trigger | Behavior & Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` | `-z-10` | `fixed inset-0 -z-10` | Ambient blush gradient behind `#journey`. |
| `<main>` (`SectionStage`) | `auto` (`isolate`) | `isolate` | Keeps backdrop behind sections. |
| `<header>` (`Navbar`) | `z-50` | `fixed top-0 z-50 backdrop-blur-md` | Fixed `h-14` (`56px`). |
| Tablet Vertical Connector Rail (`hidden md:flex lg:hidden`) | `z-10` | `absolute left-0 top-0 bottom-0 w-[48px] z-10 pointer-events-none` | Renders 3 colored dots + horizontal arrows + vertical connecting lines with downward chevrons. |
| Desktop Horizontal Arrows (`hidden lg:flex`) | `z-10` | `StaggerItem` | **Unchanged.** Hidden below `lg:`. |
| Card Grid (`curriculum-grid`) | `relative z-10` | `relative z-10` | Cards sit crisp beside the right edge of the horizontal connector arrows (`md:pl-[48px]`). |
| `curriculum-card-phase` (`<span>` inside `CurriculumCard`) | `md:z-10` | `md:absolute md:top-[10px] md:left-[108px]` | Moves the **single DOM `<span>`** into the colored `36px` top header band on tablet (`md:`) only — **zero DOM duplication** — and returns to `lg:static` on desktop. |

**Important Notes:**
- Use **HTML/CSS flex lines + tiny inline chevron `<svg>`** for the tablet vertical connector rail — **never** `preserveAspectRatio="none"`, so dots stay **100% circular** at every tablet height.
- Do **not** remove `overflow-x-clip` from `SnapSection` or add `overflow-hidden` to any ancestor wrapping the connector rail.

---

### 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Element | `base` (`< 768px`, Mobile) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `<SnapSection id="journey">` | `py-16 sm:py-20` | `md:min-h-[100svh] md:pt-[72px] md:pb-5` | `lg:min-h-0 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8` |
| `curriculum-header` | `mb-8 sm:mb-10` | `md:mb-6` | `lg:mb-5 xl:mb-8` |
| `curriculum-title` | `text-[32px] sm:text-[40px]` | `md:text-[36px]` | `lg:text-[34px] xl:text-[42px] 2xl:text-[48px]` |
| `curriculum-subtitle` | `text-[14px] sm:text-[15px]` | `md:text-[13.5px] md:leading-[1.42]` | `lg:text-[14px] xl:text-[15.5px] lg:leading-[1.5]` |
| `curriculum-grid` | `grid-cols-1 gap-6 mb-8` | `md:max-w-[660px] md:mx-auto md:pl-[48px] md:gap-5 md:mb-5` | `lg:max-w-none lg:mx-0 lg:pl-0 lg:grid-cols-3 lg:gap-4 xl:gap-6 lg:mb-5 xl:mb-8` |
| Tablet Vertical Rail | `hidden` | `md:flex` (`w-[48px]`, colored dots + arrows) | `lg:hidden` |
| Desktop Horizontal Arrows | `hidden` | `hidden` | `lg:flex` (unchanged) |
| `curriculum-card` | `max-w-[380px] border-[3px]` | `md:max-w-none md:border-[2px]` | `lg:max-w-[420px] lg:border-[3px]` |
| `curriculum-card-band` | `h-[52px]` | `md:h-[36px] md:flex md:items-center md:justify-end md:px-4` | `lg:h-[52px] xl:h-[58px] lg:block lg:px-0` |
| `Weeks` Badge | `absolute top-2.5 right-3` | `md:static` | `lg:absolute lg:top-2.5 lg:right-3 xl:top-3 xl:right-3.5` |
| Icon + Body Wrapper | `flex-col` | `md:flex-row md:items-center md:gap-5 md:px-5 md:py-3.5` | `lg:flex-col lg:items-stretch lg:gap-0 lg:px-0 lg:py-0` |
| `curriculum-card-icon-wrap` | `-mt-7 flex justify-center` | `md:mt-0 md:shrink-0` | `lg:-mt-7 xl:-mt-8` |
| `curriculum-card-icon` | `w-14 h-14` | `md:w-[68px] md:h-[68px]` | `lg:w-14 lg:h-14 xl:w-16 xl:h-16` |
| `curriculum-card-body` | `px-5 pt-3 pb-4` | `md:p-0` | `lg:px-5 lg:pt-3 lg:pb-4 xl:px-6 xl:pt-4 xl:pb-5` |
| `curriculum-card-phase` | normal flow, `mb-1` | `md:absolute md:top-[11px] md:left-[108px] md:z-10 md:mb-0` | `lg:static lg:mb-1` |
| Footer Right (PDF + Certificate) | `flex` | **`hidden`** (matches reference & `100svh` budget) | `lg:flex` (unchanged) |

---

## 2. Explicit Notes & Decision Gates (Do Not Guess)

1. **Copy discrepancy between current repo and reference image:**
   - Current `components/Curriculum.tsx` uses **`THE 16-WEEK JOURNEY`**, **`The 16-Week Curriculum at a Glance`**, **`Classes 1–4` / `Classes 5–8` / `Classes 9–12`**, **`Explore Full 16-Week Curriculum`**, etc.
   - Attached tablet reference shows **`THE 12-WEEK JOURNEY`**, **`The 12-Week Curriculum at a Glance`**, **`Weeks 1–4` / `Weeks 5–8` / `Weeks 9–12`**, **`Explore Full 12-Week Curriculum`**, etc.
   - **Rule for Flash worker:** **DO NOT change any text copy, bullet points, or PDF URL** during this layout task unless the user explicitly approves a separate copy-sync task.
2. **Tablet footer PDF + Mini Certificate visibility:**
   - The attached tablet reference image **omits** the right-hand PDF download link and mini certificate card on tablet so the entire section fits cleanly in `768×1024` (`100svh`).
   - This plan sets `hidden lg:flex` on that right block (fully preserved on desktop `lg:` and mobile? Wait: we keep `flex lg:flex` → `flex md:hidden lg:flex` so mobile keeps it if desired, or `hidden lg:flex` to match tablet cleanly. This plan uses `flex md:hidden lg:flex` so **only tablet (`md:`) hides it** without altering mobile or desktop!).
3. **Personal contact info rule:** Never introduce personal phone numbers or emails in any public UI copy.

---

## 3. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Duplicate `CurriculumCard` instances or duplicate the `{phase}` text node into separate tablet/desktop DOM trees.
- Edit any text copy, bullet strings, theme colors, icon SVGs, or PDF download link.
- Modify `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/Hero.tsx`, `components/Programme.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/SnapSection.tsx`, `components/SectionStage.tsx`, or `components/StaggerItem.tsx`.
- Alter desktop horizontal arrows (`hidden lg:flex`) or `StaggerItem` animation presets (`flipIn`, `fadeUp`, `fadeDown`, `fadeScale`).
- Install, upgrade, or remove any npm package.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 4. Micro-Tasks (Execute Strictly in Order)

### Task 1 — Update `components/CurriculumCard.tsx` for Horizontal Tablet (`md:`) Layout (Single DOM)

- **File:** `components/CurriculumCard.tsx`
- **Symbol:** `CurriculumCard`
- **Exact replacement** of the returned JSX inside `CurriculumCard`:
  ```tsx
  return (
    <div
      className={`curriculum-card relative bg-white rounded-[18px] border-[3px] md:border-[2px] lg:border-[3px] overflow-hidden shadow-[0_12px_32px_rgba(147,18,72,0.07)] flex flex-col transition-all duration-300 ${styles.cardBorder} w-full h-full max-w-[380px] md:max-w-none lg:max-w-[420px]`}
    >
      {/* Solid edge-to-edge colored top header band */}
      <div
        className={`curriculum-card-band relative w-full h-[52px] md:h-[36px] lg:h-[52px] xl:h-[58px] shrink-0 md:flex md:items-center md:justify-end md:px-4 lg:block lg:px-0 ${styles.headerBg}`}
      >
        <span
          className={`absolute top-2.5 right-3 md:static lg:absolute lg:top-2.5 lg:right-3 xl:top-3 xl:right-3.5 px-2.5 py-0.5 xl:px-3 xl:py-1 rounded-full text-[11px] xl:text-[11.5px] font-semibold shadow-xs ${styles.badgeBg}`}
        >
          {weeks}
        </span>
      </div>

      {/* Content wrapper: vertical on base/lg, horizontal [Icon | Body] on md */}
      <div className="flex flex-col md:flex-row md:items-center md:gap-5 md:px-5 md:py-3.5 lg:flex-col lg:items-stretch lg:gap-0 lg:px-0 lg:py-0 flex-1">
        {/* Icon circle: straddles seam on base/lg, vertically centered left column on md */}
        <div className="curriculum-card-icon-wrap relative z-10 flex justify-center -mt-7 md:mt-0 lg:-mt-7 xl:-mt-8 shrink-0">
          <div
            className={`curriculum-card-icon w-14 h-14 md:w-[68px] md:h-[68px] lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-full flex items-center justify-center shadow-xs ${styles.iconBg}`}
          >
            {icon}
          </div>
        </div>

        {/* Left-aligned card body */}
        <div className="curriculum-card-body flex flex-col flex-1 px-5 pt-3 pb-4 md:p-0 lg:px-5 lg:pt-3 lg:pb-4 xl:px-6 xl:pt-4 xl:pb-5 text-left">
          <span
            className={`curriculum-card-phase text-[10.5px] md:text-[10px] lg:text-[10.5px] xl:text-[11px] font-bold tracking-[0.04em] md:tracking-[0.05em] lg:tracking-[0.04em] uppercase mb-1 md:mb-0 md:absolute md:top-[11px] md:left-[108px] md:z-10 lg:static lg:mb-1 ${styles.phaseColor}`}
          >
            {phase}
          </span>

          <h3 className="curriculum-card-title font-sans font-bold text-[19px] sm:text-[20px] md:text-[19px] lg:text-[18px] xl:text-[20.5px] text-[#1F1A24] tracking-[-0.01em] leading-tight mb-3 md:mb-2 lg:mb-3 xl:mb-3.5">
            {title}
          </h3>

          <ul className="curriculum-card-list space-y-1.5 md:space-y-1 lg:space-y-1.5 xl:space-y-2 mb-4 md:mb-2.5 lg:mb-4 xl:mb-5">
            {bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start text-[12.5px] xl:text-[13.5px] text-[#352A31] leading-[1.45] md:leading-[1.4] lg:leading-[1.45]"
              >
                <span
                  className={`inline-block w-1.5 h-1.5 rounded-full mt-[7px] mr-2 shrink-0 ${styles.bulletDot}`}
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Compact inline pill tag */}
          <div
            className={`curriculum-card-tag mt-auto self-start inline-flex items-center gap-1.5 rounded-full px-3 md:px-2.5 lg:px-3 py-1 md:py-0.5 lg:py-1 text-[11.5px] md:text-[11px] lg:text-[11.5px] xl:text-[12px] font-medium ${styles.tagBg}`}
          >
            <span>{bottomTag}</span>
          </div>
        </div>
      </div>
    </div>
  );
  ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 2 — Update `SnapSection`, Header & Grid Classes in `components/Curriculum.tsx`

- **File:** `components/Curriculum.tsx`
- **Symbol:** `Curriculum`
- **Exact replacements:**
  1. `<SnapSection id="journey" ...>`:
     ```tsx
     className="curriculum-section bg-transparent py-16 sm:py-20 md:min-h-[100svh] md:pt-[72px] md:pb-5 lg:min-h-0 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8"
     ```
  2. Header container (`<div className="curriculum-header ...">`):
     ```tsx
     className="curriculum-header text-center max-w-3xl mx-auto mb-8 sm:mb-10 md:mb-6 lg:mb-5 xl:mb-8"
     ```
  3. `<h2 className="curriculum-title ...">`:
     ```tsx
     className="curriculum-title font-serif font-bold text-[32px] sm:text-[40px] md:text-[36px] lg:text-[34px] xl:text-[42px] 2xl:text-[48px] text-[#1F1A24] tracking-[-0.02em] leading-[1.08] mb-2"
     ```
  4. `<p className="curriculum-subtitle ...">`:
     ```tsx
     className="curriculum-subtitle text-[14px] sm:text-[15px] md:text-[13.5px] lg:text-[14px] xl:text-[15.5px] text-[#5C4B53] leading-[1.5] md:leading-[1.42] lg:leading-[1.5]"
     ```
  5. Grid container (`<div className="curriculum-grid ...">`):
     ```tsx
     className="curriculum-grid grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-5 lg:gap-4 xl:gap-6 items-stretch justify-items-center relative mb-8 md:mb-5 lg:mb-5 xl:mb-8 md:max-w-[660px] md:mx-auto md:pl-[48px] lg:max-w-none lg:mx-0 lg:pl-0"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 3 — Add Tablet Vertical Colored Dot-and-Arrow Connector Rail in `components/Curriculum.tsx`

- **File:** `components/Curriculum.tsx`
- **Symbol:** `Curriculum`
- **Exact insertion:** Directly **inside** `<div className="curriculum-grid ...">`, as the **first child** before Card 1's `<StaggerItem>`:
  ```tsx
  {/* Tablet Vertical Connector Rail: colored dots + horizontal ticks + downward chevrons (md only) */}
  <div
    className="pointer-events-none hidden md:flex lg:hidden absolute left-0 top-0 bottom-0 w-[48px] flex-col z-10"
    aria-hidden="true"
  >
    {/* Segment 1: Coral (Card 1 center → downward to Card 2 top) */}
    <div className="relative flex-1">
      {/* Horizontal tick from dot to Card 1 left border */}
      <span className="absolute left-[18px] right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#E69495]" />
      {/* Coral dot */}
      <span className="absolute left-[18px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#E69495] ring-4 ring-[#F4DBDB]/70" />
      {/* Vertical line dropping to Card 2 top area */}
      <span className="absolute left-[18px] -translate-x-1/2 top-1/2 -bottom-[14px] w-[2px] bg-[#E69495]" />
      {/* Downward chevron */}
      <svg
        className="w-3 h-3 text-[#C26A6C] absolute left-[18px] -translate-x-1/2 -bottom-[18px]"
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
    <div className="relative flex-1 mt-5">
      {/* Horizontal tick from dot to Card 2 left border */}
      <span className="absolute left-[18px] right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#7BAAB0]" />
      {/* Right arrowhead entering Card 2 */}
      <svg
        className="w-3 h-3 text-[#4A868B] absolute right-[2px] top-1/2 -translate-y-1/2"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 2.5L8.5 6L4.5 9.5" />
      </svg>
      {/* Teal dot */}
      <span className="absolute left-[18px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#7BAAB0] ring-4 ring-[#D7EAEB]/80" />
      {/* Vertical line dropping to Card 3 top area */}
      <span className="absolute left-[18px] -translate-x-1/2 top-1/2 -bottom-[14px] w-[2px] bg-[#7BAAB0]" />
      {/* Downward chevron */}
      <svg
        className="w-3 h-3 text-[#4A868B] absolute left-[18px] -translate-x-1/2 -bottom-[18px]"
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
    <div className="relative flex-1 mt-5">
      {/* Horizontal tick from dot to Card 3 left border */}
      <span className="absolute left-[18px] right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#C97B9D]" />
      {/* Right arrowhead entering Card 3 */}
      <svg
        className="w-3 h-3 text-[#8E3C60] absolute right-[2px] top-1/2 -translate-y-1/2"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 2.5L8.5 6L4.5 9.5" />
      </svg>
      {/* Burgundy dot */}
      <span className="absolute left-[18px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#C97B9D] ring-4 ring-[#ECD7E1]/80" />
    </div>
  </div>
  ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 4 — Center Tablet Footer CTA & Hide PDF/Certificate Block on Tablet (`md:`) Only

- **File:** `components/Curriculum.tsx`
- **Symbol:** `Curriculum`
- **Exact replacements:**
  1. Footer wrapper (`<div className="curriculum-footer ...">`):
     ```tsx
     className="curriculum-footer flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-6 pt-3 xl:pt-4 border-t border-[#F2DCE5]/60 max-w-6xl mx-auto"
     ```
  2. Footer CTA button (`className` prop on `<Button>`):
     ```tsx
     className="bg-[#931248] hover:bg-[#7A0E3B] shadow-[0_10px_28px_rgba(147,18,72,0.26)] text-sm sm:text-base md:text-[15px] lg:text-base xl:text-lg px-6 py-3 md:px-7 md:py-2.5 lg:px-6 lg:py-3 xl:px-8 xl:py-3.5"
     ```
  3. Right PDF Download + Mini Certificate wrapper (`<div className="flex flex-col sm:flex-row items-center gap-4 xl:gap-6">`):
     ```tsx
     className="flex md:hidden lg:flex flex-col sm:flex-row items-center gap-4 xl:gap-6"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 5 — Full Automated & Multi-Viewport Verification

1. Run static checks:
   ```powershell
   npx tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/Curriculum.tsx` and `components/CurriculumCard.tsx`.
2. Inspect rendered `#journey` section at **3 exact viewports**:
   - **`768×1024` (portrait tablet):**
     - Entire section (eyebrow + `<h2>` + subtitle + 3 horizontal phase cards + left vertical connector rail + centered CTA & caption) fits inside `1024px` height with zero vertical clipping.
     - `PHASE 01` / `PHASE 02` / `PHASE 03` labels sit cleanly inside each card's `36px` top colored header band aligned with the card title.
     - All 3 connector dots are **perfect circles** (`width === height`), with downward chevrons aligned between cards.
     - PDF download link & mini certificate are hidden on tablet (`md:hidden lg:flex`).
     - Zero horizontal overflow (`document.documentElement.scrollWidth === 768`).
   - **`834×1194` (iPad Air / Pro 11" portrait):**
     - Vertically centered inside `1194px` with balanced top/bottom breathing room.
   - **`1280×800` (desktop):**
     - Tablet vertical rail is **hidden** (`lg:hidden`).
     - Cards revert to 3-column vertical layout (`lg:grid-cols-3`) with icon straddling the band seam, desktop horizontal arrows visible, and PDF + mini certificate visible.
     - Zero horizontal overflow.

---

## 5. Handoff Prompt for Flash Worker

```text
Execute docs/plans/hope-curriculum-tablet-plan.md mechanically and ONLY touch components/CurriculumCard.tsx and components/Curriculum.tsx.

Rules:
1. Follow Tasks 1 through 5 strictly in order, copying every Tailwind class string and JSX block verbatim.
2. Do NOT edit copy/text/bullets/PDF URL, do NOT duplicate CurriculumCard or {phase} text nodes, do NOT alter desktop arrows or StaggerItem presets, and do NOT install packages.
3. Run the verification check after each task.
4. If any class fails to match, TypeScript fails, or a visual check violates the bounds in §1.1 (e.g., total height > 1024px at 768×1024, PHASE label misaligned in top band, oval dots, or desktop regression), STOP immediately and report the exact blocker (viewport, measured value, and offending element) instead of guessing.
```
