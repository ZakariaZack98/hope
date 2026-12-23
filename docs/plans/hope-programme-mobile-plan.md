# HOPE Programme — Smartphone (`base` / `< 768px`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Smartphone (`360×800`, `390×844`, `430×932`) single-viewport 3-card stacked layout matching the attached mobile reference — **with ALL side lines and milestone dots explicitly removed on mobile (`< 768px`)**, using a **single DOM tree**.  
> **Primary target file:** `components/Programme.tsx`  
> **Depends on / Compatible with:** `docs/plans/hope-programme-tablet-plan.md` (preserves all `md:` tablet and `lg:` desktop classes verbatim)  
> **Tailwind version:** `^3.4.19` (standard Tailwind v3 utilities and arbitrary values only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Explicit User Requirement — No Side Lines or Dots on Mobile

- **Mobile (`< 768px`):** Zero vertical ribbon, zero horizontal ribbon, zero circular milestone dots, zero connector ticks.
- **Tablet (`md:` = `768px – 1023px`):** Vertical S-ribbon stays `hidden md:block lg:hidden` (unchanged from tablet plan).
- **Desktop (`lg:` = `≥ 1024px`):** Horizontal curved ribbon stays `hidden lg:block` (unchanged).
- Cards take the **full inner container width** on mobile (`pl-0` by default; `md:pl-[68px] lg:pl-0`).

### 1.2 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)

Constraint: The entire `Programme` section (fixed header clearance + eyebrow + `<h2>` + subtitle + all 3 stacked cards + bottom breathing room) must fit cleanly inside a single portrait smartphone screen (`100svh`).

#### Budget Table at `390×844` (`100svh = 844px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Section Top Padding (`SnapSection`) | `pt-[68px]` (`56px` header + `12px` clear gap) | `68` |
| Eyebrow Pill (`programme-badge`) | `py-0.5` (`4`) + `text-[10px] leading-4` (`16`) + `2px` border | `22` |
| Gap: Eyebrow → `<h2>` | `mb-2` | `8` |
| `<h2>` (2 centered lines) | `text-[28px] leading-[1.08]` → `2 × (28 × 1.08) = 60.48` | `61` |
| Gap: `<h2>` → Subtitle | `mb-1.5` | `6` |
| Subtitle (2 centered lines) | `text-[12.5px] leading-[1.4]` → `2 × (12.5 × 1.4) = 35` | `35` |
| Header Bottom Margin (`programme-header`) | `mb-4` | `16` |
| Ribbon Wrapper Top Padding | `pt-0` (no ribbon on mobile) | `0` |
| **Card 1** (`01 / LEARN`, `p-4`) | `16` top + `20` badge + `6` gap + `24` title + `6` `mb-1.5` + `36` (2-line desc `12.5×1.42×2`) + `10` `mb-2.5` + `22` tags + `16` bottom + `2` border | `158` |
| Gap: Card 1 → Card 2 | `gap-3.5` (`14px`) | `14` |
| **Card 2** (`02 / PRACTISE`, `p-4`) | `158` (or `176` if description wraps to 3 lines) | `158`–`176` |
| Gap: Card 2 → Card 3 | `gap-3.5` (`14px`) | `14` |
| **Card 3** (`03 / SERVE`, `p-4`) | `158` (or `176` if 3-line desc; `+26` if tags wrap to 2 rows) | `158`–`202` |
| Section Bottom Padding (`SnapSection`) | `pb-4` | `16` |
| **Total Section Height** | `68 + 22 + 8 + 61 + 6 + 35 + 16 + 474 + 28 + 16` | **`734`–`796`** |
| **Vertical Slack inside `844px`** | `844 - 734` (worst-case `844 - 796`) | **`+48` to `+110`** |

#### Multi-Phone Viewport Check

| Viewport | Height (`100svh`) | Estimated Content + Padding | Remaining Vertical Slack |
| --- | ---: | ---: | ---: |
| **`360×800`** (compact Android) | `800px` | `~752px`–`790px` | **`+10px` to `+48px`** (fits cleanly) |
| **`390×844`** (iPhone 13/14/15) | `844px` | `~734px`–`796px` | **`+48px` to `+110px`** (balanced) |
| **`430×932`** (iPhone Pro Max) | `932px` | `~734px`–`760px` | **`+172px` to `+198px`** (centered) |

---

### 1.3 Typography Scale & Line-Break Audit at `390px`

Available card/header inner width at `390px` (`px-4` = `32px`): **`358px`**.

| Element | Target Line Count | Class & Computed Fit at `390px` |
| --- | --- | --- |
| Eyebrow Pill (`programme-badge`) | 1 line | `px-3 py-0.5 text-[10px] tracking-[0.06em]` (~`200px` wide) |
| `<h2>` (`programme-title`) | **2 exact lines**: `Three parts of` / `the HOPE journey.` | `text-[28px] leading-[1.08]` + `<br className="sm:hidden" />` → widest line `17 × 0.50 × 28 ≈ 238px` (`+120px` spare) |
| Subtitle (`programme-subtitle`) | **2 balanced lines** | `text-[12.5px] leading-[1.4] max-w-[340px] mx-auto sm:max-w-none` |
| Card Title (`programme-card-title`) | 1 line beside `56×56` mini-illustration | `text-[20px] leading-tight -mt-5` |
| Card Description (`programme-card-desc`) | 2–3 compact lines | `text-[12.5px] leading-[1.42] mb-2.5` inside `324px` card content width |
| Card Tag Pills | 1 row (Card 1 & 2); max 2 rows (Card 3) | `px-2 py-0.5 text-[10px] gap-1.5` (`Card 1 ≈ 284px`, `Card 2 ≈ 298px` inside `324px`) |

---

### 1.4 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` on Mobile (`base`) | Visibility on Mobile (`< 768px`) | Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` | `-z-10` | visible | Full-viewport ambient blush gradient |
| `<main>` (`SectionStage`) | `auto` (`isolate`) | visible | Keeps backdrop isolated behind sections |
| `<header>` (`Navbar`) | `z-50` | visible | Fixed `h-14` (`56px`) |
| Desktop Horizontal Ribbon | `z-20` | **`hidden`** (`hidden lg:block`) | Never rendered visually on mobile |
| Tablet Vertical S-Ribbon | `z-10` | **`hidden`** (`hidden md:block lg:hidden`) | **Explicitly removed from mobile view** |
| Card Stack Grid (`programme-grid`) | `relative z-10` | visible | Full width inside `px-4`, zero left gutter offset |
| Card Surface (`<article>`) | local (`backdrop-blur-sm`) | visible | Safe; no overhanging sibling elements |

---

### 1.5 Breakpoint Diff Matrix (`base` / `sm` / `md` / `lg`)

| Element | `base` (`< 640px`, Smartphone) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `<SnapSection id="programme">` | `min-h-[100svh] pt-[68px] pb-4` | `md:pt-[76px] md:pb-6` | `lg:min-h-0 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8` |
| `programme-header` | `mb-4 sm:mb-8` | `md:mb-8` | `lg:mb-6 xl:mb-8` |
| `programme-badge` | `px-3 py-0.5 text-[10px] mb-2` | `sm:px-3.5 sm:py-1 sm:text-[11px] sm:mb-3` | `xl:text-xs` |
| `programme-title` | `text-[28px] leading-[1.08] mb-1.5` (`<br className="sm:hidden" />`) | `md:text-[40px] md:mb-2.5` | `lg:text-[40px] xl:text-[50px] 2xl:text-[54px] lg:mb-3` |
| `programme-subtitle` | `text-[12.5px] leading-[1.4] max-w-[340px] mx-auto` | `sm:max-w-none md:text-[14px] md:leading-[1.45]` | `lg:text-[15px] xl:text-[17px] lg:leading-[1.5]` |
| Ribbon + Grid Wrapper | `relative pt-0` | `md:pt-0 md:max-w-[660px] md:mx-auto` | `lg:max-w-none lg:mx-0 lg:pt-12` |
| Side Ribbon & Dots | **ALL HIDDEN** | `hidden md:block lg:hidden` (vertical S-ribbon) | `hidden lg:block` (horizontal ribbon) |
| `programme-grid` | `grid-cols-1 gap-3.5 pl-0` | `md:gap-6 md:pl-[68px]` | `lg:grid-cols-3 lg:pl-0 lg:gap-10 xl:gap-14 2xl:gap-16` |
| `programme-card` | `rounded-[18px] p-4` | `sm:rounded-[20px] md:p-5` | `lg:p-6 xl:p-7 lg:min-h-[250px] xl:min-h-[280px]` |
| `programme-card-illu` | `w-14 h-14 rounded-[12px]` | `sm:w-16 sm:h-16 sm:rounded-[14px] md:w-[72px] md:h-[72px]` | `lg:w-16 lg:h-16 xl:w-[76px] xl:h-[76px]` |
| `programme-card-title` | `text-[20px] -mt-5 mb-1.5 gap-1.5` | `sm:text-[22px] md:text-[23px] md:-mt-8 md:mb-2` | `lg:text-[22px] xl:text-[26px] lg:-mt-5 xl:-mt-7 lg:mb-2.5` |
| `programme-card-desc` | `text-[12.5px] leading-[1.42] mb-2.5` | `sm:text-[13px] md:text-[13.5px] md:leading-[1.48] md:mb-3` | `lg:text-[13px] xl:text-[14.5px] lg:leading-[1.52] lg:mb-4` |
| Tag Pills | `px-2 py-0.5 text-[10px]` | `sm:px-2.5 sm:py-1 sm:text-[11px]` | `xl:text-[11.5px]` |

---

## 2. Explicit Notes & Decision Gates (Do Not Guess)

1. **Copy discrepancy between current repo and reference image:**
   - Current `components/Programme.tsx` says **`THE 16-WEEK EXPERIENCE`**, **`Class 8–9`**, **`Groups of 5`**, **`Free Gynae Consult`**.
   - Attached mobile reference shows **`THE 12-WEEK EXPERIENCE`**, **`Classes 8–9 & 10–12`**, **`Parent Preview`**, **`CPR Manikins`**.
   - **Rule for Flash worker:** **DO NOT change any copy or tag strings** during this layout task. Keep existing repo text untouched unless the user explicitly approves a separate copy-sync task.
2. **Side line & dots rule:** Do **NOT** render any vertical line, S-curve, dot, or horizontal tick on `< 768px`. Verify at `390×844` that zero connector SVG/dots are visible.
3. **Personal contact info rule:** Never introduce personal phone numbers or emails in any public UI copy.

---

## 3. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Show any ribbon, line, dot, or connector tick on mobile (`< 768px`).
- Duplicate `JOURNEY_PARTS` cards into separate mobile/tablet/desktop DOM trees.
- Edit any text copy, tag strings, SVG mini-illustration internals, or `JOURNEY_PARTS` data fields.
- Modify `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/Hero.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/SnapSection.tsx`, `components/SectionStage.tsx`, or `components/StaggerItem.tsx`.
- Remove or alter tablet (`md:`) vertical S-ribbon or desktop (`lg:`) horizontal ribbon classes.
- Add `overflow-hidden` to any ancestor wrapping the cards.
- Install, upgrade, or remove any npm package.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 4. Micro-Tasks (Execute Strictly in Order)

> **Prerequisite check:** Before editing, read `components/Programme.tsx` lines 160–295 to confirm whether `hope-programme-tablet-plan.md` has already been applied. Every class string below preserves **both** `md:` (tablet) and `lg:` (desktop) breakpoints safely.

### Task 1 — Update Mobile Section Padding & Header Classes in `components/Programme.tsx`

- **File:** `components/Programme.tsx`
- **Symbol:** `Programme`
- **Exact replacements:**
  1. `<SnapSection id="programme" ...>`:
     ```tsx
     className="programme-section bg-transparent min-h-[100svh] pt-[68px] pb-4 sm:py-20 md:min-h-[100svh] md:pt-[76px] md:pb-6 lg:min-h-0 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8 flex flex-col justify-center"
     ```
  2. Header container (`<div className="programme-header ...">`):
     ```tsx
     className="programme-header text-center max-w-3xl mx-auto mb-4 sm:mb-8 md:mb-8 lg:mb-6 xl:mb-8"
     ```
  3. Eyebrow badge (`<div className="programme-badge ...">`):
     ```tsx
     className="programme-badge inline-flex items-center gap-1.5 px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-[#FDF2F6] border border-[#ECCBD8] text-[#4E1B30] font-semibold text-[10px] sm:text-[11px] xl:text-xs tracking-[0.06em] uppercase mb-2 sm:mb-3 shadow-[0_2px_8px_rgba(147,18,72,0.06)]"
     ```
  4. `<h2 className="programme-title ...">` (inserts `<br className="sm:hidden" />` for exact 2-line mobile break):
     ```tsx
     <h2 className="programme-title font-serif font-bold text-[28px] sm:text-[42px] md:text-[40px] lg:text-[40px] xl:text-[50px] 2xl:text-[54px] text-[#7A103D] tracking-[-0.02em] leading-[1.08] mb-1.5 sm:mb-2.5 lg:mb-3">
       Three parts of <br className="sm:hidden" />
       the HOPE journey.
     </h2>
     ```
  5. `<p className="programme-subtitle ...">`:
     ```tsx
     className="programme-subtitle text-[12.5px] sm:text-[15.5px] md:text-[14px] lg:text-[15px] xl:text-[17px] text-[#3B2E35] leading-[1.4] sm:leading-[1.5] md:leading-[1.45] lg:leading-[1.5] max-w-[340px] mx-auto sm:max-w-none"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 2 — Ensure Ribbon Wrapper & Grid Have Zero Mobile Top/Left Offset

- **File:** `components/Programme.tsx`
- **Symbol:** `Programme`
- **Exact replacements:**
  1. Ribbon + Grid wrapper:
     ```tsx
     <div className="relative pt-0 sm:pt-4 md:pt-0 md:max-w-[660px] md:mx-auto lg:max-w-none lg:mx-0 lg:pt-12">
     ```
  2. Verify BOTH ribbon containers remain strictly hidden on mobile (`< 768px`):
     - Desktop horizontal ribbon contains `hidden lg:block`.
     - Tablet vertical S-ribbon (if already added) contains `hidden md:block lg:hidden`.
  3. `<div className="programme-grid ...">`:
     ```tsx
     className="programme-grid relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-3.5 sm:gap-6 md:pl-[68px] lg:pl-0 lg:gap-10 xl:gap-14 2xl:gap-16 items-stretch"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`. Confirm visually at `390×844` that **no side lines or dots appear** and cards span the full inner width (`px-4`).

### Task 3 — Apply Compact Mobile Card Density & Tag Sizing

- **File:** `components/Programme.tsx`
- **Symbol:** `Programme`
- **Exact replacements:**
  1. `<article className="programme-card ...">`:
     ```tsx
     className="programme-card bg-[#FFFDFD]/95 backdrop-blur-sm rounded-[18px] sm:rounded-[20px] border border-[#F0D9E2] shadow-[0_14px_38px_-10px_rgba(122,16,61,0.10)] p-4 sm:p-6 md:p-5 lg:p-6 xl:p-7 lg:min-h-[250px] xl:min-h-[280px] flex flex-col h-full text-left transition-colors duration-300 hover:border-[#DFB1C4]"
     ```
  2. Top row wrapper (`<div className="flex items-start justify-between gap-3 mb-1.5 sm:mb-2">`):
     ```tsx
     <div className="flex items-start justify-between gap-2 sm:gap-3 mb-1.5 sm:mb-2">
     ```
  3. Phase badge pill (`<span>` inside top row):
     ```tsx
     className="inline-flex items-center rounded-full bg-[#931248] text-white px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9.5px] sm:text-[10.5px] xl:text-[11px] font-bold tracking-[0.06em] uppercase shadow-xs"
     ```
  4. `<div className="programme-card-illu ...">`:
     ```tsx
     className="programme-card-illu w-14 h-14 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] lg:w-16 lg:h-16 xl:w-[76px] xl:h-[76px] rounded-[12px] sm:rounded-[14px] overflow-hidden border border-[#F2DCE5] bg-[#FDF1F5] shrink-0 shadow-xs"
     ```
  5. `<h3 className="programme-card-title ...">`:
     ```tsx
     className="programme-card-title font-serif font-bold text-[20px] sm:text-[22px] md:text-[23px] lg:text-[22px] xl:text-[26px] text-[#7A103D] tracking-[-0.01em] leading-tight -mt-5 md:-mt-8 lg:-mt-5 xl:-mt-7 mb-1.5 sm:mb-2.5 md:mb-2 lg:mb-2.5 flex items-center gap-1.5 sm:gap-2 flex-wrap"
     ```
     and the emoji span inside it:
     ```tsx
     <span className="text-[16px] sm:text-[18px] xl:text-[21px]" aria-hidden="true">
     ```
  6. `<p className="programme-card-desc ...">`:
     ```tsx
     className="programme-card-desc text-[12.5px] sm:text-[13px] md:text-[13.5px] lg:text-[13px] xl:text-[14.5px] text-[#2F252B] leading-[1.42] sm:leading-[1.52] md:leading-[1.48] lg:leading-[1.52] mb-2.5 sm:mb-4 md:mb-3 lg:mb-4 flex-1"
     ```
  7. Tag pill `<span>` inside `programme-card-tags`:
     ```tsx
     className="inline-flex items-center rounded-full bg-[#F5E1E8] text-[#4A2635] px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] xl:text-[11.5px] font-medium"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`.

### Task 4 — Full Automated & Multi-Viewport Verification

1. Run static checks:
   ```powershell
   npx tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/Programme.tsx`.
2. Inspect rendered `#programme` section at **4 exact viewports**:
   - **`360×800` (compact Android):** zero side lines/dots, zero horizontal overflow (`scrollWidth === 360`), all 3 cards visible inside single screen or minimal `<10px` variance.
   - **`390×844` (iPhone 13/14/15):**
     - **Zero side lines, dots, or horizontal ticks** anywhere beside cards.
     - `<h2>` wraps cleanly into **2 exact lines**: `Three parts of` / `the HOPE journey.`
     - All 3 cards + eyebrow + header fit inside `844px` with balanced vertical breathing room.
     - Zero horizontal overflow (`document.documentElement.scrollWidth === 390`).
   - **`768×1024` (portrait tablet):** tablet vertical S-ribbon (if implemented) and `md:` single-screen layout remain completely intact.
   - **`1280×800` (desktop):** horizontal ribbon + 3 stepped cards (`lg:grid-cols-3`) render identically with zero regressions.

---

## 5. Handoff Prompt for Flash Worker

```text
Execute docs/plans/hope-programme-mobile-plan.md mechanically and ONLY touch components/Programme.tsx.

Rules:
1. Follow Tasks 1 through 4 strictly in order, copying every Tailwind class string verbatim.
2. CRITICAL: Do NOT show any vertical/horizontal line, ribbon, dot, or connector tick on mobile (< 768px). Keep all md: and lg: classes intact.
3. Do NOT edit copy/text/tag strings, do NOT modify mini-illustration SVGs, do NOT install packages, and do NOT duplicate JOURNEY_PARTS cards.
4. Run the verification check after each task.
5. If any class fails to match, TypeScript fails, or a visual check violates the bounds in §1.2 (e.g., side dots appear on mobile, height > 844px at 390×844, horizontal overflow, or tablet/desktop regression), STOP immediately and report the exact blocker (viewport, measured value, and offending element) instead of guessing.
```
