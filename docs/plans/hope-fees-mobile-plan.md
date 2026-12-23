# HOPE Fees & Seats — Smartphone (`base` / `< 768px`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Smartphone (`390×844`, `414×896`, `375×667`) single-column stacked layout with **centered 2-line serif heading**, **2 compact cards with right-aligned square illustrations**, **`tabular-nums` display prices**, **`min-h-[48px]` accessible full-width CTAs**, and a **compact bottom assistance note**, matching the attached mobile portrait reference using a **single DOM tree**.  
> **Primary target files:** `components/FeesAndSeats.tsx`, `components/PricingCard.tsx`  
> **Preserves existing work:** `hope-fees-tablet-plan.md` (`md:` classes) and desktop (`lg:`) 2-column side-by-side layout are already applied and remain **100% intact**.  
> **Tailwind version:** `^3.4.19` (standard Tailwind v3 utilities and arbitrary values only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`)

Why the current mobile layout overflows `100svh`:  
In `components/PricingCard.tsx`, the header/illustration row currently uses **`flex-col sm:flex-row`**, which stacks the `95×95px` illustration **below** the price/subtitle on `< 640px` smartphones (`+105px` wasted height per card → `+210px` total!). Changing it to **`flex-row items-center`** on `base` restores the compact side-by-side row from the mobile reference and cuts total height down into a single `390×844` screen.

#### Budget Table at `390×844` (`100svh = 844px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Section Top Padding (`SnapSection`) | `pt-[62px]` (`56px` header + `6px` clear gap) | `62` |
| Eyebrow Pill (`Pill variant="badge" size="sm"`) | `py-0.5` (`4`) + `14` text + `2px` border | `20` |
| Gap: Eyebrow → `<h2>` | `mb-1.5` | `6` |
| `<h2>` (2 exact centered lines) | `text-[25px] leading-[1.08]` × 2 lines (`<br className="sm:hidden" />`) | `54` |
| Gap: `<h2>` → Subtitle | `mb-1` | `4` |
| Subtitle (2 centered lines) | `text-[11.5px] leading-[1.35]` × 2 lines | `32` |
| Header Bottom Margin | `mb-3` (`12px`) | `12` |
| **Card 1** (`STANDARD ENROLMENT`, `p-3.5`) | `14` top + `20` badge + `6` `mb-1.5` + `80` header/illu row + `8` `mb-2` + `8` (`pt-2` + border) + `68` (4× `11px` items + `3×4` gap) + `10` `mb-2.5` + `48` CTA (`min-h-[48px]`) + `14` bottom + `4` border | `280` |
| Gap: Card 1 → Card 2 | `gap-3` (`12px`) | `12` |
| **Card 2** (`SPONSORED & LIFETIME BENEFITS`) | Same rhythm (`+14px` max if longest bullet/title wraps 1 extra line) | `280`–`294` |
| Grid Bottom Margin | `mb-2.5` (`10px`) | `10` |
| Financial Assistance Banner | `px-3 py-1.5 text-[10.5px] leading-[1.3]` | `34` |
| Section Bottom Padding (`SnapSection`) | `pb-3` (`12px`) | `12` |
| **Total Section Height** | `62 + 20 + 6 + 54 + 4 + 32 + 12 + 280 + 12 + 280 + 10 + 34 + 12` | **`818`** (`832` worst-case) |
| **Vertical Slack inside `844px`** | `844 - 818` (centered via `min-h-[100svh]` + `justify-center`) | **`+26`** (`+12` worst-case) |

#### Multi-Phone Viewport Check

| Viewport | Height (`100svh`) | Estimated Total | Status |
| --- | ---: | ---: | --- |
| **`390×844`** (iPhone 12/13/14) | `844px` | `~818px`–`832px` | **`+12px` to `+26px` slack** — fits 1 screen |
| **`414×896`** (iPhone XR/11/Plus) | `896px` | `~818px` | **`+78px` slack** — balanced vertically |
| **`375×667`** (iPhone SE, short viewport) | `667px` | `~832px` | Native vertical scroll fallback (`SnapSection` disables snap below `1024px`) — zero clipping or horizontal overflow |

---

### 1.2 Card Anatomy, Illustration Scaling & CTA Fit at `375px` / `390px`

- At **`375px`** (strictest smartphone width):
  - Container padding (`px-3.5 sm:px-6`): `28px` total → **`347px`** card outer width.
  - Card padding (`p-3.5 sm:p-5 md:px-5 md:py-4 lg:p-5`): `28px` + `border-2` (`4px`) → **`315px`** inner width.
- **Header & Illustration Row (`flex-row items-center gap-2.5` on `base`):**
  - Left text block (`flex-1 min-w-0`): `315 - 80 - 10 =` **`225px`** width (`240px` at `390px`).
  - Right illustration (`w-[80px] sm:w-[110px] md:w-[104px] lg:w-[95px] aspect-square shrink-0`): `80×80px` on mobile, rounded-xl, `object-contain p-1`.
  - Never squeezes the title (`Complete 16-Week Programme` / `Sponsored Seats & Ambassador Network`) or clips the price (`BDT 1,000` / `FREE`).
- **CTA Button Single-Line Fit at `375px`:**
  - Full-width `w-full min-h-[48px] text-[13.5px]` inside `315px`.
  - Longest CTA label (`"Apply for Sponsored Seat →"`, 26 chars) ≈ `180px` wide → **`+135px` spare**, guaranteed 1 single line!

---

### 1.3 Typography & Tabular Numerals Audit

| Element | Class & Computed Fit at `390px` | Line Count |
| --- | --- | --- |
| `<h2>` (`Accessible fees &` / `continuing benefits.`) | `text-[25px] leading-[1.08]` + `<br className="sm:hidden" />` | **2 exact centered lines** |
| Subtitle | `text-[11.5px] leading-[1.35] max-w-[336px] mx-auto sm:max-w-none` | **2 centered lines** |
| Card Title (`<h3>`) | `text-[15.5px] sm:text-[19px] md:text-[18px] lg:text-[17px] leading-tight` | **1–2 lines** |
| Display Price (`BDT 1,000` / `FREE`) | `font-serif font-extrabold tabular-nums text-[24px] sm:text-[32px] md:text-[30px] lg:text-[28px] leading-none` | **1 line** |
| Price Sublabel | `text-[11px] sm:text-[13px] leading-tight` | **1 line** |
| Checklist Items (`<li>`) | `text-[11px] sm:text-[13.5px] md:text-[13px] lg:text-[12.5px] leading-[1.32]` | **1–2 lines** |
| Assistance Banner | `text-[10.5px] sm:text-[13px] md:text-[12.5px] lg:text-[14px] leading-[1.3]` | **1–2 lines** |

---

### 1.4 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Stacking Context Trigger | Mobile Visibility & Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` | `-z-10` | `fixed inset-0 -z-10` | Ambient blush gradient behind `#fees-and-seats`. |
| `<main>` (`SectionStage`) | `auto` (`isolate`) | `isolate` | Keeps backdrop isolated inside `<main>`. |
| `<header>` (`Navbar`) | `z-50` | `fixed top-0 z-50 backdrop-blur-md` | Fixed `h-14` (`56px`). |
| Pricing Cards (`<article>`) | local (`relative`) | `backdrop-blur-sm` | Safe: no overhanging sibling badges escaping card border. |
| Buttons & Focus Rings | local inside card | none | No `overflow-hidden` on `<article>`, card wrapper, or `<SnapSection>` — focus rings & shadows never clip. |
| Assistance Banner | natural flow | none | Centered compact card below both pricing cards. |

---

### 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Element | `base` (`< 640px`, Smartphone) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `<SnapSection id="fees-and-seats">` | `min-h-[100svh] pt-[62px] pb-3` | `md:pt-[70px] md:pb-4` | `lg:min-h-0 lg:pt-[88px] lg:pb-6 xl:pt-24 xl:pb-8` |
| Container Padding | `px-3.5 pt-0` | `sm:px-6 md:pt-0` | `lg:px-8 lg:pt-2` |
| Header Margin | `mb-3 sm:mb-8` | `md:mb-5` | `lg:mb-8` |
| Header `<h2>` | `text-[25px]` (`<br className="sm:hidden" />`) | `md:text-[36px]` | `lg:text-[42px]` |
| Header Subtitle | `text-[11.5px] leading-[1.35] max-w-[336px] mx-auto` | `md:text-[14px] md:max-w-[560px]` | `lg:text-[15px] lg:max-w-none` |
| Cards Grid | `grid-cols-1 gap-3 mb-2.5` | `md:max-w-[660px] md:mx-auto md:gap-4 md:mb-5` | `lg:grid-cols-2 lg:max-w-none lg:mx-0 lg:gap-8 lg:mb-8` |
| `PricingCard` Padding | `rounded-[18px] p-3.5` | `sm:rounded-[22px] md:px-5 md:py-4` | `lg:p-5` |
| Header/Illu Row | **`flex-row items-center gap-2.5 mb-2`** | `sm:items-center md:mb-2.5` | `lg:items-start lg:mb-3` |
| Illustration | `w-[80px] rounded-xl p-1` | `md:w-[104px] md:rounded-2xl md:p-1.5` | `lg:w-[95px] lg:p-2` |
| Display Price | `text-[24px] tabular-nums leading-none` | `md:text-[30px]` | `lg:text-[28px]` |
| Checklist Spacing | `space-y-1 pt-2 mb-2.5 text-[11px]` | `md:space-y-1 md:pt-2.5 md:mb-2.5 md:text-[13px]` | `lg:space-y-2 lg:pt-3 lg:mb-3.5 lg:text-[12.5px]` |
| CTA Button | `w-full min-h-[48px] text-[13.5px]` | `md:text-[14px]` | `lg:min-h-0 lg:text-[13px]` |
| Assistance Banner | `rounded-xl px-3 py-1.5 text-[10.5px]` | `md:py-2 md:text-[12.5px]` | `lg:rounded-full lg:py-2.5 lg:text-[14px]` |

---

## 2. Explicit Notes & Decision Gates (Do Not Guess)

1. **Copy discrepancy between current repo and reference image:** Keep existing repo copy (`16-Week`, `batch of 15`, `12 online doctor-led theory classes`, `Health Ambassador Certificate`) untouched until the user approves a separate copy-sync task.
2. **Mobile Navbar (`HOPE / আশা` + hamburger + `Enroll`):** Out of scope for this task — do **not** edit `Navbar.tsx` or `NavbarNav.tsx`.
3. **Personal contact info rule:** Never introduce personal phone numbers or emails in any public UI copy.

---

## 3. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Duplicate `PricingCard` blocks into separate mobile/tablet/desktop DOM trees.
- Edit any text copy, prices, bullet strings, image paths, alt text, or href targets.
- Alter tablet (`md:`) or desktop (`lg:`) classes beyond adding the `base` mobile utilities below.
- Modify `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/ui/Button.tsx`, `components/ui/Pill.tsx`, `components/SnapSection.tsx`, `components/SectionStage.tsx`, or `components/StaggerItem.tsx`.
- Add `overflow-hidden` to any ancestor wrapping the cards, buttons, or focus rings.
- Install, upgrade, or remove any npm package.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 4. Micro-Tasks (Execute Strictly in Order)

### Task 1 — Compact Mobile `flex-row` Card Anatomy in `components/PricingCard.tsx`

- **File:** `components/PricingCard.tsx`
- **Symbol:** `PricingCard`
- **Exact replacements:**
  1. `<article>`:
     ```tsx
     className="relative h-full bg-[#FFFEFE]/95 backdrop-blur-sm border-2 border-[#E5B8C8] rounded-[18px] sm:rounded-[22px] shadow-[0_12px_28px_-10px_rgba(142,18,69,0.1)] p-3.5 sm:p-5 md:px-5 md:py-4 lg:p-5 flex flex-col justify-between text-left transition-colors duration-300 hover:border-[#8E1245]/55"
     ```
  2. Top badge wrapper:
     ```tsx
     className="mb-1.5 sm:mb-2.5 md:mb-1.5 lg:mb-2.5"
     ```
  3. Header & Illustration row (`flex-row` on **all** viewports!):
     ```tsx
     className="flex flex-row items-center lg:items-start justify-between gap-2.5 mb-2 sm:mb-3 md:mb-2.5 lg:mb-3"
     ```
  4. Card `<h3>` title:
     ```tsx
     className="font-serif font-bold text-[15.5px] sm:text-[19px] md:text-[18px] lg:text-[17px] text-[#2B1B24] leading-tight mb-0.5 sm:mb-1"
     ```
  5. Display price `<span>`:
     ```tsx
     className="font-serif font-extrabold tabular-nums text-[24px] sm:text-[32px] md:text-[30px] lg:text-[28px] leading-none text-[#8E1245] tracking-tight"
     ```
  6. Price sublabel `<p>`:
     ```tsx
     className="text-[11px] sm:text-[13px] text-[#5A4550] font-medium leading-tight"
     ```
  7. Illustration container:
     ```tsx
     className="relative w-[80px] sm:w-[110px] md:w-[104px] lg:w-[95px] aspect-square shrink-0 self-center lg:self-start bg-[#FFF5F8] rounded-xl sm:rounded-2xl p-1 sm:p-2 md:p-1.5 lg:p-2 border border-[#F2D5E0]"
     ```
  8. Feature `<ul>` and `<li>`:
     ```tsx
     className="space-y-1 sm:space-y-2 md:space-y-1 lg:space-y-2 mb-2.5 sm:mb-4 md:mb-2.5 lg:mb-3.5 border-t border-[#F2D5E0] pt-2 sm:pt-3 md:pt-2.5 lg:pt-3"
     ```
     ```tsx
     className="flex items-start gap-1.5 sm:gap-2 text-[11px] sm:text-[13.5px] md:text-[13px] lg:text-[12.5px] text-[#3B2833]"
     ```
  9. CTA `<Button>` `className`:
     ```tsx
     className={`w-full justify-center min-h-[48px] lg:min-h-0 text-[13.5px] md:text-[14px] lg:text-[13px] ${
       ctaVariant === "outline-burgundy"
         ? "bg-[#FCEEF3] hover:bg-[#F8DFE8] border-[#E5B8C8] text-[#6E1538]"
         : ""
     }`}
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 2 — Tighten Mobile Section Padding, Header & Assistance Banner in `components/FeesAndSeats.tsx`

- **File:** `components/FeesAndSeats.tsx`
- **Symbol:** `FeesAndSeats`
- **Exact replacements:**
  1. `<SnapSection id="fees-and-seats" ...>`:
     ```tsx
     className="fees-section bg-transparent min-h-[100svh] pt-[62px] pb-3 sm:py-16 md:pt-[70px] md:pb-4 lg:min-h-0 lg:pt-[88px] lg:pb-6 xl:pt-24 xl:pb-8 flex flex-col justify-center overflow-x-clip"
     ```
  2. Inner container:
     ```tsx
     className="relative max-w-[1200px] mx-auto px-3.5 sm:px-6 lg:px-8 w-full pt-0 lg:pt-2"
     ```
  3. Header wrapper:
     ```tsx
     className="text-center max-w-2xl mx-auto mb-3 sm:mb-8 md:mb-5 lg:mb-8"
     ```
  4. Header `<h2>` (locks exact 2-line break on `<sm`):
     ```tsx
     <h2 className="font-serif font-bold text-[25px] sm:text-[36px] md:text-[36px] lg:text-[42px] text-[#2B1B24] tracking-[-0.02em] leading-[1.08] lg:leading-[1.12] mb-1 sm:mb-2.5 md:mb-1.5 lg:mb-2.5">
       Accessible fees &amp; <br className="sm:hidden" />
       continuing benefits.
     </h2>
     ```
  5. Header subtitle `<p>`:
     ```tsx
     className="text-[11.5px] sm:text-[15px] md:text-[14px] lg:text-[15px] text-[#5A4550] leading-[1.35] sm:leading-relaxed md:leading-[1.4] lg:leading-relaxed max-w-[336px] mx-auto sm:max-w-none md:max-w-[560px] lg:max-w-none"
     ```
  6. Pricing cards grid wrapper:
     ```tsx
     className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6 md:gap-4 lg:gap-8 items-stretch mb-2.5 sm:mb-8 md:mb-5 lg:mb-8 md:max-w-[660px] md:mx-auto lg:max-w-none lg:mx-0"
     ```
  7. Financial assistance banner `<div>`:
     ```tsx
     className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2.5 md:py-2 lg:py-2.5 rounded-xl sm:rounded-full md:rounded-xl lg:rounded-full bg-[#FFF9FB] border border-[#E5B8C8] shadow-[0_4px_16px_rgba(142,18,69,0.06)] text-[10.5px] sm:text-[13px] md:text-[12.5px] lg:text-[14px] leading-[1.3] text-[#4A323D] font-medium text-center"
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 3 — Full Automated & Multi-Viewport Verification

1. Run static checks:
   ```powershell
   npx.cmd tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/FeesAndSeats.tsx` and `components/PricingCard.tsx`.
2. Inspect rendered `#fees-and-seats` section at **3 exact viewports**:
   - **`390×844` (iPhone 12/13/14):**
     - `<h2>` renders on **2 exact centered lines**: `Accessible fees &` / `continuing benefits.`
     - Both pricing cards use side-by-side **`flex-row`** (`text left / 80×80 illustration right`).
     - Both CTAs span full width, measure **`>= 48px` tall**, and stay on **1 single line**.
     - Header + both cards + assistance note fit inside **`844px`** (`~818px`–`832px`).
     - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - **`768×1024` (portrait tablet):** matches `hope-fees-tablet-plan.md` cleanly.
   - **`1280×800` (desktop):** side-by-side 2-column grid (`lg:grid-cols-2`) intact with zero regressions.

---

## 5. Worker Handoff Block

```text
Execute docs/plans/hope-fees-mobile-plan.md mechanically and ONLY touch components/PricingCard.tsx and components/FeesAndSeats.tsx.

Rules:
1. Follow Tasks 1 through 3 strictly in order, copying every Tailwind class string verbatim.
2. Do NOT edit copy/text/prices/bullet strings/image paths, do NOT touch Button.tsx or Navbar/NavbarNav, do NOT duplicate PricingCard blocks, and do NOT install packages.
3. Run the verification check after each task.
4. If any token, class, or measurement conflicts with the repo (e.g., total height > 844px at 390×844, CTA wraps to 2 lines at 375px, CTA height < 48px on mobile, or tablet/desktop layout regresses), STOP immediately and report a 3-line diff proposal (file:line / measured issue / proposed single-line fix) instead of guessing.
```
