# HOPE Fees & Seats — Tablet (`md`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Tablet (`768×1024` / `834×1194`) single-viewport layout with **centered header**, **2 stacked full-width pricing/benefits cards** (`md:max-w-[660px]`), **right-aligned square illustrations**, **`tabular-nums` display prices**, **`min-h-[48px]` accessible full-width CTAs**, and **centered financial-assistance banner**, using a **single DOM tree**.  
> **Primary target files:** `components/FeesAndSeats.tsx`, `components/PricingCard.tsx`  
> **Tailwind version:** `^3.4.19` (standard Tailwind v3 utilities and arbitrary values only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`)

Constraint: Both stacked cards (`STANDARD ENROLMENT` + `SPONSORED & LIFETIME BENEFITS`), header stack, and financial-assistance pill must fit cleanly inside **one portrait tablet viewport (`100svh = 1024px`)** with zero clipping or vertical scroll.

> **Why tightening is required:** With unadjusted `p-5` + `110px` illustration + `space-y-2` + `48px` CTA, each card reaches `~359px` → total height `~1,043px` (**`19px` OVER `1024px`**). Tightening card vertical padding (`md:py-4 md:px-5`), header/list gaps (`md:mb-2.5`, `md:space-y-1`), and illustration size (`md:w-[104px]`) brings total height safely to **`972px` (`+52px` slack inside `1024px`)**.

#### Budget Table at `768×1024` (`100svh = 1024px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Section Top Padding (`SnapSection`) | `md:pt-[70px]` (`56px` header + `14px` clear gap) | `70` |
| Eyebrow Pill (`Pill variant="badge" size="sm"`) | `py-1` (`8`) + `14` text + `2px` border | `24` |
| Gap: Eyebrow → `<h2>` | `mb-2` | `8` |
| `<h2>` (`Accessible fees & continuing benefits.`) | `md:text-[36px] leading-[1.1]` (1 crisp line!) | `40` |
| Gap: `<h2>` → Subtitle | `mb-1.5` | `6` |
| Subtitle (2 centered lines) | `md:text-[14px] leading-[1.4]` × 2 lines (`max-w-[560px]`) | `39` |
| Header Bottom Margin | `md:mb-5` | `20` |
| **Card 1** (`STANDARD ENROLMENT`, `md:py-4 md:px-5`) | `16` top + `22` badge + `6` `mb-1.5` + `104` header/illu row + `10` `mb-2.5` + `10` (`pt-2.5` + border) + `91` (4× single-line items `13px leading-[1.35]` + `3×5` gap) + `10` `mb-2.5` + `48` CTA (`min-h-[48px]`) + `16` bottom + `4` border | `337` |
| Gap: Card 1 → Card 2 | `md:gap-4` (`16px`) | `16` |
| **Card 2** (`SPONSORED & LIFETIME BENEFITS`) | Same exact height | `337` |
| Grid Bottom Margin | `md:mb-5` | `20` |
| Financial Assistance Banner Pill | `px-4 py-2 text-[12.5px]` | `40` |
| Section Bottom Padding (`SnapSection`) | `md:pb-4` | `16` |
| **Total Section Content + Padding Height** | `70 + 24 + 8 + 40 + 6 + 39 + 20 + 337 + 16 + 337 + 20 + 40 + 16` | **`973`** |
| **Vertical Slack inside `1024px`** | `1024 - 973` (centered via `md:min-h-[100svh]` + `justify-center`) | **`+51`** |

#### Budget Check at `834×1194` (iPad Air / Pro 11" portrait)

- Total content + padding height: **`973px`**
- Remaining vertical slack (centered vertically via `justify-center`): **`+221px`** (~`110px` top/bottom)

---

### 1.2 Card Anatomy, Illustration Balance & CTA Audit at `768px`

- Viewport width: **`768px`**; inner container padding (`sm:px-6` = `48px` total) → **`720px`**.
- Centered card stack (`md:max-w-[660px] md:mx-auto lg:max-w-none`): **`660px` card width** (`54px` left/right margin to viewport edges).
- **Header & Illustration Row (`flex-row` on `sm+`):**
  - Left text column (`flex-1 min-w-0`): `title` (`22px`) + `price` (`34px`, `tabular-nums`) + `priceSub` (`18px`) ≈ `80px`.
  - Right illustration (`md:w-[104px] aspect-square shrink-0`): `104×104px`, `object-contain p-1` inside `#FFF5F8` rounded square. Balanced vertically beside the heading + price block without pushing card height past `337px`.
- **Checklist Width Check:**
  - Card inner width: `660 - 4 (border) - 40 (md:px-5) - 24 (icon+gap) =` **`592px`**.
  - Longest bullet (`"Free gynaecologist consultation (lifetime for Ambassadors)"`, 58 chars) at `md:text-[13px]` ≈ `354px` → **fits on 1 crisp line** (`+238px` spare).
- **CTA Hierarchy & Touch Targets:**
  - Primary (`Enrol Your Daughter →`): solid burgundy (`variant="primary"`), **`min-h-[48px]`** on `<lg` (`md:min-h-[48px] lg:min-h-0`), `text-[14px] lg:text-[13px]`, `rounded-full`.
  - Secondary (`Apply for Sponsored Seat →`): soft blush tint override (`bg-[#FCEEF3] hover:bg-[#F8DFE8] border-[#E5B8C8] text-[#6E1538]`), **`min-h-[48px]`** on `<lg`, matching the attached tablet reference while leaving `components/ui/Button.tsx` **untouched**!
- **Repo Bug Flagged:** Existing `PricingCard.tsx` line 38 has **`lg:p-4.5`**, which is **not** a valid Tailwind v3 spacing token (ignored silently by Tailwind 3.4). Replace with explicit **`lg:p-5`** so desktop padding stays `20px` predictably.

---

### 1.3 Typography & Tabular Numerals Audit

| Element | Class & Computed Fit at `768px` | Line Count |
| --- | --- | --- |
| `<h2>` (`Accessible fees & continuing benefits.`, 38 chars) | `md:text-[36px] tracking-[-0.02em] leading-[1.1]` → `38 × 0.49 × 36 ≈ 670px` inside `720px` | **1 crisp line** (`+50px` spare) |
| Subtitle (124 chars) | `md:text-[14px] leading-[1.4] max-w-[560px] mx-auto` | **2 centered lines** |
| Card Title (`<h3>`) | `text-[17px] sm:text-[19px] md:text-[18px] lg:text-[17px]` | **1 line** |
| Display Price (`BDT 1,000` / `FREE`) | `font-serif font-extrabold tabular-nums text-[26px] sm:text-[32px] md:text-[30px] lg:text-[28px] leading-none` | **1 line** |
| Checklist Copy (`<li>`) | `text-[12.5px] sm:text-[13.5px] md:text-[13px] lg:text-[12.5px] leading-[1.35]` | **1 line each** |
| CTA Button | `w-full min-h-[48px] lg:min-h-0 text-[14px] lg:text-[13px]` | **1 line** |

---

### 1.4 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Stacking Context Trigger | Behavior & Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` | `-z-10` | `fixed inset-0 -z-10` | Ambient blush gradient behind `#fees-and-seats`. |
| `<main>` (`SectionStage`) | `auto` (`isolate`) | `isolate` | Keeps backdrop isolated inside `<main>`. |
| `<header>` (`Navbar`) | `z-50` | `fixed top-0 z-50 backdrop-blur-md` | Fixed `h-14` (`56px`). |
| Pricing Cards (`<article>`) | local (`relative`) | `backdrop-blur-sm` | Safe: cards have no overhanging sibling badges or drawers escaping their border. |
| Buttons & Focus Rings | local inside card | none | No `overflow-hidden` on `<article>`, card wrapper, or `<SnapSection>` — focus rings & hover shadows never clip! |
| Financial Assistance Banner | natural flow | none | Centered cleanly below cards inside `px-4 sm:px-6`. |

---

### 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Element | `base` (`< 768px`, Mobile) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `<SnapSection id="fees-and-seats">` | `py-12 sm:py-16` | `md:min-h-[100svh] md:pt-[70px] md:pb-4` | `lg:min-h-0 lg:pt-[88px] lg:pb-6 xl:pt-24 xl:pb-8` |
| Inner Container Padding (`pt-*`) | `pt-6` | `md:pt-0` | `lg:pt-2` |
| Header Margin | `mb-8 sm:mb-10` | `md:mb-5` | `lg:mb-8` |
| Header `<h2>` | `text-[30px] sm:text-[36px]` | `md:text-[36px]` | `lg:text-[42px]` |
| Header Subtitle | `text-[14px] sm:text-[15px]` | `md:text-[14px] md:leading-[1.4] md:max-w-[560px] md:mx-auto` | `lg:text-[15px] lg:max-w-none` |
| Cards Grid | `grid-cols-1 gap-6 mb-8` | `md:grid-cols-1 md:max-w-[660px] md:mx-auto md:gap-4 md:mb-5` | `lg:grid-cols-2 lg:max-w-none lg:mx-0 lg:gap-8 lg:mb-8` |
| `PricingCard` Padding | `p-4 sm:p-5` | `md:px-5 md:py-4` | `lg:p-5` (fixes invalid `lg:p-4.5`) |
| Card Illustration | `w-[95px] sm:w-[110px]` | `md:w-[104px]` | `lg:w-[95px]` |
| Display Price | `text-[26px] sm:text-[32px]` | `md:text-[30px] tabular-nums leading-none` | `lg:text-[28px]` |
| Checklist Spacing | `space-y-2 pt-3 mb-4` | `md:space-y-1 md:pt-2.5 md:mb-2.5` | `lg:space-y-2 lg:pt-3 lg:mb-3.5` |
| CTA Button | `w-full min-h-[48px]` | `w-full min-h-[48px] text-[14px]` | `lg:min-h-0 lg:text-[13px]` |
| Assistance Banner | `rounded-2xl sm:rounded-full px-4 py-2.5 text-[13px]` | `md:rounded-xl md:py-2 md:text-[12.5px]` | `lg:rounded-full lg:py-2.5 lg:text-[14px]` |

---

## 2. Explicit Notes & Decision Gates (Do Not Guess)

1. **Copy discrepancy between current repo and reference image:**
   - Current repo uses **`Complete 16-Week Programme`**, **`12 online doctor-led theory classes (45 min)`**, **`Sponsored seats per batch of 15`**, **`Health Ambassador Certificate`**, etc.
   - Attached tablet reference shows **`Complete 12-Week Programme`**, **`6 live online sessions with female doctors`**, **`1–2 sponsored seats per batch of 10`**, **`QR-verified Ambassador Certificate`**.
   - **Rule for Flash worker:** **DO NOT edit any copy or pricing strings** during this layout task unless the user explicitly approves a separate copy-sync task.
2. **Navbar tablet drawer:** Out of scope — do **not** edit `Navbar.tsx` or `NavbarNav.tsx`.
3. **Personal contact info rule:** Never introduce personal phone numbers or emails in any public UI copy.

---

## 3. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Duplicate `PricingCard` blocks into separate tablet/desktop/mobile DOM trees.
- Edit any text copy, feature bullet strings, image paths, alt text, or href targets.
- Modify `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/ui/Button.tsx`, `components/ui/Pill.tsx`, `components/SnapSection.tsx`, `components/SectionStage.tsx`, or `components/StaggerItem.tsx`.
- Add `overflow-hidden` to any ancestor wrapping the cards, buttons, or focus rings.
- Install, upgrade, or remove any npm package.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 4. Micro-Tasks (Execute Strictly in Order)

### Task 1 — Update `components/PricingCard.tsx` (`tabular-nums`, Tight `md:` Rhythm, `48px` CTA & Fix `lg:p-4.5`)

- **File:** `components/PricingCard.tsx`
- **Symbol:** `PricingCard`
- **Exact replacements:**
  1. `<article>`:
     ```tsx
     className="relative h-full bg-[#FFFEFE]/95 backdrop-blur-sm border-2 border-[#E5B8C8] rounded-[22px] shadow-[0_12px_28px_-10px_rgba(142,18,69,0.1)] p-4 sm:p-5 md:px-5 md:py-4 lg:p-5 flex flex-col justify-between text-left transition-colors duration-300 hover:border-[#8E1245]/55"
     ```
  2. Top badge wrapper:
     ```tsx
     className="mb-2.5 md:mb-1.5 lg:mb-2.5"
     ```
  3. Header & Illustration row:
     ```tsx
     className="flex flex-col sm:flex-row sm:items-center lg:items-start justify-between gap-2.5 mb-3 md:mb-2.5 lg:mb-3"
     ```
  4. Card `<h3>` title:
     ```tsx
     className="font-serif font-bold text-[17px] sm:text-[19px] md:text-[18px] lg:text-[17px] text-[#2B1B24] leading-tight mb-1"
     ```
  5. Price `<span>` (adds **`tabular-nums`** and `leading-none`):
     ```tsx
     className="font-serif font-extrabold tabular-nums text-[26px] sm:text-[32px] md:text-[30px] lg:text-[28px] leading-none text-[#8E1245] tracking-tight"
     ```
  6. Illustration container:
     ```tsx
     className="relative w-[95px] sm:w-[110px] md:w-[104px] lg:w-[95px] aspect-square shrink-0 self-center sm:self-center lg:self-start bg-[#FFF5F8] rounded-2xl p-2 md:p-1.5 lg:p-2 border border-[#F2D5E0]"
     ```
  7. Feature `<ul>`:
     ```tsx
     className="space-y-2 md:space-y-1 lg:space-y-2 mb-4 md:mb-2.5 lg:mb-3.5 border-t border-[#F2D5E0] pt-3 md:pt-2.5 lg:pt-3"
     ```
     and each `<li>`:
     ```tsx
     className="flex items-start gap-2 text-[12.5px] sm:text-[13.5px] md:text-[13px] lg:text-[12.5px] text-[#3B2833]"
     ```
  8. CTA `<Button>` (adds **`min-h-[48px] lg:min-h-0`** + subtle rose tint for secondary `outline-burgundy`):
     ```tsx
     <Button
       href={ctaHref}
       variant={ctaVariant}
       size="sm"
       className={`w-full justify-center min-h-[48px] lg:min-h-0 text-[14px] lg:text-[13px] ${
         ctaVariant === "outline-burgundy"
           ? "bg-[#FCEEF3] hover:bg-[#F8DFE8] border-[#E5B8C8] text-[#6E1538]"
           : ""
       }`}
     >
       {ctaText}
     </Button>
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 2 — Update Section Padding, Header & Grid Classes in `components/FeesAndSeats.tsx`

- **File:** `components/FeesAndSeats.tsx`
- **Symbol:** `FeesAndSeats`
- **Exact replacements:**
  1. `<SnapSection id="fees-and-seats" ...>`:
     ```tsx
     className="fees-section bg-transparent py-12 sm:py-16 md:min-h-[100svh] md:pt-[70px] md:pb-4 lg:min-h-0 lg:pt-[88px] lg:pb-6 xl:pt-24 xl:pb-8 flex flex-col justify-center overflow-x-clip"
     ```
  2. Inner container (`<div className="relative max-w-[1200px] ...">`):
     ```tsx
     className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 md:pt-0 lg:pt-2"
     ```
  3. Header wrapper:
     ```tsx
     className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 md:mb-5 lg:mb-8"
     ```
  4. Header `<h2>`:
     ```tsx
     className="font-serif font-bold text-[30px] sm:text-[36px] md:text-[36px] lg:text-[42px] text-[#2B1B24] tracking-[-0.02em] leading-[1.1] lg:leading-[1.12] mb-2.5 md:mb-1.5 lg:mb-2.5"
     ```
  5. Header subtitle `<p>`:
     ```tsx
     className="text-[14px] sm:text-[15px] md:text-[14px] lg:text-[15px] text-[#5A4550] leading-relaxed md:leading-[1.4] lg:leading-relaxed md:max-w-[560px] md:mx-auto lg:max-w-none"
     ```
  6. Pricing cards grid wrapper:
     ```tsx
     className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-4 lg:gap-8 items-stretch mb-8 md:mb-5 lg:mb-8 md:max-w-[660px] md:mx-auto lg:max-w-none lg:mx-0"
     ```
  7. Financial assistance banner `<div>`:
     ```tsx
     className="inline-flex items-center gap-2 px-4 py-2.5 md:py-2 lg:py-2.5 rounded-2xl sm:rounded-full md:rounded-xl lg:rounded-full bg-[#FFF9FB] border border-[#E5B8C8] shadow-[0_4px_16px_rgba(142,18,69,0.06)] text-[13px] md:text-[12.5px] lg:text-[14px] text-[#4A323D] font-medium text-center"
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 3 — Full Automated & Multi-Viewport Verification

1. Run static checks:
   ```powershell
   npx.cmd tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/FeesAndSeats.tsx` and `components/PricingCard.tsx`.
2. Inspect rendered `#fees-and-seats` section at **3 exact viewports** (plus `834×1194` portrait tablet):
   - **`768×1024` (portrait tablet):**
     - Header + both stacked cards + financial-assistance banner fit cleanly inside **`1024px`** (`~973px`, **`+51px` slack**, zero vertical clipping).
     - `<h2>` renders on **1 crisp centered line**.
     - `BDT 1,000` and `FREE` render with `tabular-nums`.
     - Both CTA buttons measure **`>= 48px` tall** and span full card width.
     - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - **`1024×768` & `1280×800` (desktop):**
     - Side-by-side 2-column grid (`lg:grid-cols-2`) renders evenly with matching card heights (`items-stretch`).
     - Zero horizontal overflow and zero CTA clipping.

---

## 5. Worker Handoff Block

```text
Execute docs/plans/hope-fees-tablet-plan.md mechanically and ONLY touch components/PricingCard.tsx and components/FeesAndSeats.tsx.

Rules:
1. Follow Tasks 1 through 3 strictly in order, copying every Tailwind class string verbatim.
2. Do NOT edit copy/text/prices/bullet strings/image paths, do NOT touch Button.tsx or Navbar/NavbarNav, do NOT duplicate PricingCard blocks, and do NOT install packages.
3. Run the verification check after each task.
4. If any token, class, or measurement conflicts with the repo (e.g., total height > 1024px at 768×1024, checklist bullet wraps to 2 lines at 768px, CTA height < 48px on tablet, or desktop 2-column grid regresses), STOP immediately and report a 3-line diff proposal (file:line / measured issue / proposed single-line fix) instead of guessing.
```
