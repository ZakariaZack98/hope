# HOPE Safeguarding — Smartphone (`base` / `< 768px`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Smartphone (`390×844`, `414×896`, `375×667`) single-column stacked layout with a **centered vertical dashed connector rail**, **4 compact horizontal cards (`text left / thumbnail right`)**, **top-left pills & top-right circular stat badges**, and a **full-width `min-h-[48px]` bottom CTA**, matching the attached mobile portrait reference using a **single DOM tree**.  
> **Primary target file:** `components/Safeguarding.tsx`  
> **Preserves existing work:** `hope-safeguarding-tablet-plan.md` (`md:` 2×2 grid & dashed circular ring) and desktop (`lg:`) radial 3-column dome layout are already applied in `components/Safeguarding.tsx` and stay **100% intact**.  
> **Tailwind version:** `^3.4.19` (standard Tailwind v3 utilities and arbitrary values only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`)

Why the current `base` layout overflows `100svh`:  
Currently `<article className="safeguarding-card">` uses `flex-col sm:flex-row`, which stacks the `150px` illustration **below** the text on `< 640px` smartphones (`~280px` per card → `~1,120px` total!). Switching `<article>` to **`flex-row`** on `base` cuts every card height in half (~`118px–122px`).

#### Budget Table at `390×844` (`100svh = 844px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Section Top Padding (`SnapSection`) | `pt-[62px]` (`56px` header + `6px` clear gap) | `62` |
| Hub: Heart-in-Hands Emblem | `w-10 h-10 mb-1` | `44` |
| Hub: `<h2>` (2 centered lines) | `text-[25px] leading-[1.1]` × 2 lines | `55` |
| Hub: 3 Golden Stars | `mt-1.5` (`6`) + `18px` center star | `24` |
| Hub → Card 01 Gap (covers `-top-4` = `16px` badge) | `gap-y-5` (`20px`, leaving **`4px` clear** above stat badge) | `20` |
| **Card 01** (`01 / PARENTAL CONSENT`) | `pt-[38px]` (pill + title + rule) + `42` (3-line desc) + `6` `mb-1.5` + `18` pill + `10` bottom + `4` border | `118` |
| Gap: Card 01 → Card 02 (dashed line visible!) | `gap-y-5` (`20px`) | `20` |
| **Card 02** (`02 / DIGITAL PRIVACY`) | Same compact horizontal rhythm | `118` |
| Gap: Card 02 → Card 03 (dashed line visible!) | `gap-y-5` (`20px`) | `20` |
| **Card 03** (`03 / SUPERVISION`) | Same compact rhythm (incl. `Helplines: 999, 109, 1098.`) | `120` |
| Gap: Card 03 → Card 04 (dashed line visible!) | `gap-y-5` (`20px`) | `20` |
| **Card 04** (`04 / TRANSPARENCY`) | 2–3 line desc | `116` |
| Gap: Card 04 → Bottom CTA | `mt-4` (`16px`) | `16` |
| Bottom Full-Width CTA (`min-h-[48px]`) | `w-full min-h-[48px]` (meets **strict 48px touch target**) | `48` |
| Section Bottom Padding (`SnapSection`) | `pb-3` (`12px`) | `12` |
| **Total Section Height** | `62 + 44 + 55 + 24 + 20 + 118 + 20 + 118 + 20 + 120 + 20 + 116 + 16 + 48 + 12` | **`813`** |
| **Vertical Slack inside `844px`** | `844 - 813` (centered via `min-h-[100svh]` + `justify-center`) | **`+31`** |

#### Multi-Phone Viewport Audit

| Viewport | Height (`100svh`) | Estimated Total | Status |
| --- | ---: | ---: | --- |
| **`390×844`** (iPhone 12/13/14) | `844px` | `~813px` | **`+31px` slack** — fits cleanly in 1 screen |
| **`414×896`** (iPhone XR/11/Plus) | `896px` | `~813px` | **`+83px` slack** — balanced vertically |
| **`375×667`** (iPhone SE, short viewport) | `667px` | `~813px` | Native vertical scroll fallback (`SnapSection` disables snap below `1024px`) — zero clipping or overlap |

---

### 1.2 Vertical Connector Rail & Node Alignment (`block md:hidden`)

- **Mobile (`< 768px`):** Subtle **center vertical dashed line** running straight behind the 4 stacked cards (`left-1/2 -translate-x-1/2`), starting below the hub stars (`top-[142px]`) and terminating at the bottom of Card `04` (`bottom-4`), matching the attached smartphone reference where the dashed pink line peeks smoothly between Cards `01`/`02`, `02`/`03`, and `03`/`04`.
  - Exact element:
    ```tsx
    <div
      className="pointer-events-none block md:hidden absolute left-1/2 -translate-x-1/2 top-[148px] bottom-4 w-0 border-l-2 border-dashed border-[#DFB3C4]/90 z-0"
      aria-hidden="true"
    />
    ```
- **Tablet (`md:` = `768px – 1023px`):** Circular dashed ring stays **`hidden md:flex lg:hidden`** (unchanged).
- **Desktop (`lg:` = `≥ 1024px`):** Radial SVG orbital ring stays **`hidden lg:flex`** (unchanged).

---

### 1.3 Card Component Anatomy & Overhanging Badge Contract at `390px`

- Viewport width: **`390px`**; container padding (`px-3.5 sm:px-6` = `28px` total) → **`362px` card outer width**.
- **Top Corner Ribbon Pill (`01 / PARENTAL CONSENT`, etc.):**
  - Position: `left-3 -top-2.5 md:left-4 md:-top-3` (`~136px` wide max → `x = 12px` to `x = 148px`).
  - Style on mobile: `px-2.5 py-0.5 text-[8.5px]`.
- **Overhanging Circular Stat Badge (`100% REQUIRED`, `0% RECORDED`, `1:5 RATIO`, `FULL PREVIEW`):**
  - Position on **ALL 4 cards** on `<lg`: `right-3 -top-4 md:right-4 md:-top-5` (`w-[46px] h-[46px] md:w-[54px] md:h-[54px]`).
  - Occupies `x = 304px` to `x = 350px` inside `362px` card → **12px clear inside card right edge (zero viewport clipping!)**.
  - Horizontal clearance from ribbon pill: **`156px`** — zero collision!
- **Card Title (`<h3>`):**
  - Positioned full-width across top on `<lg`: `absolute top-[16px] left-3.5 right-3.5 pr-12 pb-1 border-b border-[#F1D8E2]` (`md:top-7 md:left-4 md:right-4 md:pr-0 md:pb-1.5 lg:static`).
  - `"Written Consent & Safe Travel"` at `text-[14.5px]` (`~206px` wide) fits easily on **1 crisp line** inside `286px` (`334 - 48px pr-12`) — zero overlap with stat badge!
- **Text & Thumbnail Row (below title):**
  - **ALL 4 cards** use **`flex-row`** on mobile (`base`), putting text **left** and thumbnail **right** (matching the attached mobile reference!). Tablet/desktop mirroring stays `md:flex-row-reverse lg:flex-row-reverse` on `!isLeft`.
  - Thumbnail: `w-[78px] md:w-[104px] lg:w-[126px] xl:w-[154px] aspect-[5/4] rounded-xl md:rounded-2xl` (`78×62px` on mobile).
  - Description width on mobile: `362 - 4 (border) - 28 (px-3.5) - 78 (illu) - 10 (gap-2.5) =` **`242px`** → `text-[10.5px] leading-[1.32]` (3 crisp lines).
  - Bottom pill chip: `px-2 py-0.5 text-[9.5px] whitespace-nowrap`.
- **Bottom Mobile CTA Accessibility:**
  - `w-full md:w-auto min-h-[48px]` — meets the **strict `48px` minimum tap target** requirement!

---

### 1.4 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Stacking Context Trigger | Mobile Visibility & Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` | `-z-10` | `fixed inset-0 -z-10` | Ambient blush gradient behind `#safeguarding`. |
| `<main>` (`SectionStage`) | `auto` (`isolate`) | `isolate` | Keeps backdrop isolated inside `<main>`. |
| `<header>` (`Navbar`) | `z-50` | `fixed top-0 z-50 backdrop-blur-md` | Fixed `h-14` (`56px`). |
| Mobile Vertical Dashed Rail | `z-0` | `block md:hidden absolute left-1/2 z-0` | Strictly **behind** all 4 cards (`z-10`). |
| Tablet Dashed Circular Ring | `z-0` | `hidden md:flex lg:hidden z-0` | Hidden on mobile. |
| Desktop Radial SVG Ring | `z-0` | `hidden lg:flex z-0` | Hidden on mobile & tablet. |
| Cards Grid | `relative z-10` | `relative z-10` | All 4 opaque/translucent cards render cleanly above the dashed rail. |
| Card Surface (`<article>`) | local | `backdrop-blur-sm` | Safe: ribbon pills & stat badges are **siblings outside `<article>`**. |
| Corner Pills & Circular Stat Badges | `z-20` | `absolute z-20` | Never clipped or trapped by card `backdrop-blur-sm`. |
| Bottom Policy CTA (`safeguarding-cta`) | `relative z-20` | `relative z-20` | Full-width `min-h-[48px]` above dashed rail. |

---

### 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Element | `base` (`< 768px`, Smartphone) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `<SnapSection id="safeguarding">` | `min-h-[100svh] pt-[62px] pb-3` | `md:pt-[72px] md:pb-5` | `lg:min-h-0 lg:py-24` |
| Container Padding | `px-3.5 sm:px-6` | `sm:px-6` | `lg:px-8` |
| Connector Accent | `block md:hidden` vertical center dashed line | `hidden md:flex lg:hidden` `280×280` dashed ring | `hidden lg:flex` SVG orbital ring |
| Outer Grid | `grid-cols-1 gap-y-5` | `md:grid-cols-2 md:gap-x-6 md:gap-y-10` | `lg:grid-cols-[1fr_minmax(220px,280px)_1fr] lg:gap-4 xl:gap-6` |
| Emblem (`HeartHandsEmblem`) | `w-10 h-10 mb-1` | `md:w-12 md:h-12 md:mb-2` | `xl:w-14 xl:h-14` |
| Hub `<h2>` | `text-[25px]` (2 lines) | `md:text-[34px]` (2 lines) | `lg:text-[26px] xl:text-[32px] 2xl:text-[34px]` (3 lines) |
| Stars Wrapper | `mt-1.5 gap-1.5` (`w-4` / `w-5` / `w-4`) | `md:mt-2 md:gap-2` (`w-5` / `w-7` / `w-5`) | `lg:mt-3` |
| Corner Ribbon Pill | `left-3 -top-2.5 px-2.5 py-0.5 text-[8.5px]` | `md:left-4 md:-top-3 md:px-3.5 md:py-1 md:text-[10px]` | `lg:left-5` / `lg:right-5` |
| Circular Stat Badge | `right-3 -top-4 w-[46px] h-[46px]` | `md:right-4 md:-top-5 md:w-[54px] md:h-[54px]` | `lg:right-[10%]` / `lg:left-[10%] lg:w-[56px] xl:w-[66px]` |
| `<article className="safeguarding-card">` | `flex-row rounded-[16px] px-3.5 pt-[38px] pb-2.5 gap-2.5` | `md:rounded-[20px] md:px-4 md:pt-[64px] md:pb-4 md:gap-3` (`!isLeft: md:flex-row-reverse`) | `lg:rounded-r-[160px]` / `lg:rounded-l-[160px] lg:pt-7 lg:pb-5` |
| Card `<h3>` | `absolute top-[16px] left-3.5 right-3.5 pr-12 text-[14.5px] pb-1` | `md:top-7 md:left-4 md:right-4 md:pr-0 md:text-[17px] md:pb-1.5` | `lg:static lg:mb-2 lg:pb-2 xl:text-[20px]` |
| Card Description | `text-[10.5px] leading-[1.32] mb-1.5` | `md:text-[11.5px] md:leading-[1.38] md:mb-2.5` | `lg:text-[12px] xl:text-[13px] lg:leading-[1.48] lg:mb-3` |
| Card Pill | `px-2 py-0.5 text-[9.5px]` | `md:px-2.5 md:py-0.5 md:text-[10.5px]` | `lg:px-3 lg:py-1 lg:text-[11px] xl:text-[11.5px]` |
| Card Thumbnail | `w-[78px] rounded-xl` | `md:w-[104px] md:rounded-2xl` | `lg:w-[126px] xl:w-[154px]` |
| Bottom CTA `<a>` | `w-full min-h-[48px] justify-center` | `md:w-auto md:min-h-0` | `lg:py-2.5 xl:py-3` |

---

## 2. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Duplicate `LEFT_PILLARS`, `RIGHT_PILLARS`, `SafeguardingCard`, or any text nodes.
- Edit any text copy, helpline numbers (`999, 109, 1098`), image paths, alt text, or SVG icon paths.
- Introduce any personal phone numbers or email addresses.
- Alter tablet (`md:`) 2×2 grid layout, tablet dashed ring (`hidden md:flex lg:hidden`), desktop (`lg:`) radial layout, or desktop SVG orbital ring (`hidden lg:flex`).
- Modify `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/Hero.tsx`, `components/Programme.tsx`, or `components/Curriculum.tsx`.
- Add `overflow-hidden` to any ancestor wrapping the corner pills, circular stat badges, or dashed connector rail.
- Install, upgrade, or remove any npm package.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 3. Micro-Tasks (Execute Strictly in Order)

### Task 1 — Compact `HeartHandsEmblem` & `SafeguardingCard` Mobile Classes in `components/Safeguarding.tsx`

- **File:** `components/Safeguarding.tsx`
- **Symbols:** `HeartHandsEmblem`, `SafeguardingCard`
- **Exact replacements:**
  1. `HeartHandsEmblem` `<svg>` `className`:
     ```tsx
     className="w-10 h-10 md:w-12 md:h-12 xl:w-14 xl:h-14 mx-auto mb-1 md:mb-2 text-[#8E204E] shrink-0"
     ```
  2. Top corner ribbon tab inside `SafeguardingCard`:
     ```tsx
     className={`absolute -top-2.5 md:-top-3 z-20 inline-flex items-center px-2.5 py-0.5 md:px-3.5 md:py-1 rounded-full bg-[#C85A7F] text-white text-[8.5px] md:text-[10px] xl:text-[10.5px] font-bold tracking-[0.06em] uppercase shadow-[0_4px_12px_rgba(147,18,72,0.22)] ${
       isLeft ? "left-3 md:left-4 lg:left-5" : "left-3 md:left-4 lg:left-auto lg:right-5"
     }`}
     ```
  3. Circular stat badge (`safeguarding-stat`):
     ```tsx
     className={`safeguarding-stat absolute -top-4 md:-top-5 xl:-top-6 z-20 w-[46px] h-[46px] md:w-[54px] md:h-[54px] lg:w-[56px] lg:h-[56px] xl:w-[66px] xl:h-[66px] rounded-full bg-[#FCF1F5] border-2 border-[#C85A7F] shadow-[0_6px_16px_rgba(147,18,72,0.12)] flex flex-col items-center justify-center text-center leading-none shrink-0 ${
       isLeft
         ? "right-3 md:right-4 lg:right-[10%]"
         : "right-3 md:right-4 lg:right-auto lg:left-[10%]"
     }`}
     ```
     and inner stat value / sub-label spans:
     ```tsx
     <span className="text-[11px] md:text-[13px] xl:text-[15px] font-extrabold text-[#5D1333] tracking-tight">
       {pillar.statValue}
     </span>
     <span className="text-[6px] md:text-[7px] xl:text-[8px] font-bold text-[#8A355A] tracking-[0.05em] uppercase mt-0.5">
       {pillar.statSub}
     </span>
     ```
  4. `<article className="safeguarding-card ...">` (`flex-row` on **all 4 cards** on mobile!):
     ```tsx
     className={`safeguarding-card relative h-full lg:h-auto bg-[#FFFEFE]/95 backdrop-blur-sm border-2 border-[#E5B8C8] shadow-[0_14px_34px_-12px_rgba(147,18,72,0.14)] px-3.5 pt-[38px] pb-2.5 md:px-4 md:pt-[64px] md:pb-4 lg:px-5 lg:pt-7 lg:pb-5 xl:px-6 xl:pt-8 xl:pb-5 flex flex-row items-center gap-2.5 md:gap-3 lg:gap-3 xl:gap-4 transition-colors duration-300 hover:border-[#C85A7F] ${
       isLeft
         ? "rounded-[16px] md:rounded-[20px] lg:rounded-l-[22px] lg:rounded-r-[160px]"
         : "rounded-[16px] md:rounded-[20px] lg:rounded-r-[22px] lg:rounded-l-[160px] md:flex-row-reverse lg:flex-row-reverse"
     }`}
     ```
  5. `<h3 className="safeguarding-card-title ...">`:
     ```tsx
     className="safeguarding-card-title font-serif font-bold text-[14.5px] md:text-[17px] lg:text-[17px] xl:text-[20px] text-[#5D1333] leading-[1.15] pb-1 md:pb-1.5 mb-0 lg:pb-2 lg:mb-2 border-b border-[#F1D8E2] absolute top-[16px] left-3.5 right-3.5 pr-12 md:top-7 md:left-4 md:right-4 md:pr-0 lg:static"
     ```
  6. `<p className="safeguarding-card-desc ...">`:
     ```tsx
     className="safeguarding-card-desc text-[10.5px] md:text-[11.5px] lg:text-[12px] xl:text-[13px] text-[#352A31] leading-[1.32] md:leading-[1.38] lg:leading-[1.48] mb-1.5 md:mb-2.5 lg:mb-3"
     ```
  7. `<span className="safeguarding-card-pill ...">`:
     ```tsx
     className="safeguarding-card-pill self-start inline-flex items-center gap-1 md:gap-1.5 whitespace-nowrap rounded-full bg-[#F8E9EF] border border-[#ECCBD8] text-[#5C1F38] px-2 py-0.5 md:px-2.5 md:py-0.5 lg:px-3 lg:py-1 text-[9.5px] md:text-[10.5px] lg:text-[11px] xl:text-[11.5px] font-semibold"
     ```
  8. Thumbnail wrapper (`safeguarding-card-illu`):
     ```tsx
     className={`safeguarding-card-illu relative w-[78px] md:w-[104px] lg:w-[126px] xl:w-[154px] aspect-[5/4] shrink-0 overflow-hidden rounded-xl md:rounded-2xl ${
       isLeft ? "lg:mr-1" : "lg:ml-1"
     }`}
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 2 — Add Mobile Vertical Dashed Connector Rail & Update Section Padding

- **File:** `components/Safeguarding.tsx`
- **Symbol:** `Safeguarding`
- **Exact replacements:**
  1. `<SnapSection id="safeguarding" ...>`:
     ```tsx
     className="safeguarding-section bg-transparent min-h-[100svh] pt-[62px] pb-3 md:pt-[72px] md:pb-5 lg:min-h-0 lg:py-24 flex flex-col justify-center overflow-x-clip"
     ```
  2. Inner container (`<div className="relative max-w-[1440px] ...">`):
     ```tsx
     className="relative max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 w-full"
     ```
  3. Directly **after** the tablet dashed circular ring `</div>` and **before** the grid `<div>`, insert:
     ```tsx
     {/* Mobile Vertical Center Dashed Connector Rail (< md) */}
     <div
       className="pointer-events-none block md:hidden absolute left-1/2 -translate-x-1/2 top-[148px] bottom-4 w-0 border-l-2 border-dashed border-[#DFB3C4]/90 z-0"
       aria-hidden="true"
     />
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 3 — Tune Mobile Hub, Grid Gap & Full-Width Accessible `48px` CTA

- **File:** `components/Safeguarding.tsx`
- **Symbol:** `Safeguarding`
- **Exact replacements:**
  1. Main grid wrapper:
     ```tsx
     className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_minmax(220px,280px)_1fr] xl:grid-cols-[1fr_minmax(250px,320px)_1fr] gap-y-5 md:gap-x-6 md:gap-y-10 lg:gap-4 xl:gap-6 items-stretch lg:items-center"
     ```
  2. Center hub wrapper (`safeguarding-hub`):
     ```tsx
     className="safeguarding-hub order-1 md:col-span-2 lg:col-span-1 lg:order-2 flex flex-col items-center justify-center text-center px-2 py-0 md:py-1 lg:py-4 relative"
     ```
  3. Hub `<h2>` className:
     ```tsx
     className="safeguarding-title font-serif font-bold text-[25px] sm:text-[32px] md:text-[34px] lg:text-[26px] xl:text-[32px] 2xl:text-[34px] text-[#5D1333] tracking-[-0.02em] leading-[1.1] md:leading-[1.12]"
     ```
  4. Stars wrapper & stars:
     ```tsx
     className="mt-1.5 md:mt-2 lg:mt-3 flex items-center justify-center gap-1.5 md:gap-2"
     ```
     with stars sized:
     ```tsx
     <FivePointStar className="w-4 h-4 md:w-5 md:h-5 opacity-85" />
     <FivePointStar className="w-5 h-5 md:w-7 md:h-7" />
     <FivePointStar className="w-4 h-4 md:w-5 md:h-5 opacity-85" />
     ```
  5. Bottom CTA wrapper (`safeguarding-cta`) and `<a>`:
     ```tsx
     className="safeguarding-cta relative z-20 mt-4 md:mt-7 lg:mt-10 flex justify-center"
     ```
     ```tsx
     className="inline-flex w-full md:w-auto min-h-[48px] md:min-h-0 items-center justify-center gap-2 rounded-full bg-[#9E2452] hover:bg-[#821B42] text-white px-6 py-2.5 xl:px-7 xl:py-3 text-[13.5px] xl:text-[14.5px] font-semibold shadow-[0_10px_28px_rgba(147,18,72,0.28)] transition-colors duration-200"
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 4 — Full Automated & Multi-Viewport Verification

1. Run static checks:
   ```powershell
   npx.cmd tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/Safeguarding.tsx`.
2. Inspect rendered `#safeguarding` section at **3 exact viewports**:
   - **`390×844` (iPhone 12/13/14):**
     - Emblem + 2-line title + 3 stars + all 4 horizontal cards (`text left / thumbnail right`) + full-width `min-h-[48px]` CTA fit cleanly inside `844px` (`~813px`, `+31px` slack).
     - Subtle vertical center dashed line peeks smoothly between Cards `01`/`02`, `02`/`03`, and `03`/`04`.
     - Zero overlap between ribbon pills, card titles, and circular stat badges.
     - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - **`768×1024` (portrait tablet):**
     - 2×2 grid, `280×280` dashed circular ring, uniform top-left pills / top-right stat badges, and centered auto-width CTA remain 100% intact.
   - **`1280×800` (desktop):**
     - Radial 3-column layout, mirrored D-dome cards, and SVG orbital ring remain 100% intact. Mobile vertical dashed line is hidden (`md:hidden`).

---

## 4. Worker Handoff Block

```text
Execute docs/plans/hope-safeguarding-mobile-plan.md mechanically and ONLY touch components/Safeguarding.tsx.

Rules:
1. Follow Tasks 1 through 4 strictly in order, copying every Tailwind class string verbatim.
2. Do NOT duplicate cards/pillars/text, do NOT edit copy/helpline numbers/image paths, do NOT alter tablet md: 2×2 grid or desktop lg: radial layout, and do NOT install packages.
3. Run the verification check after each task.
4. If any token, class, or measurement conflicts with the repo (e.g., total height > 844px at 390×844, title touches circular stat badge, CTA height < 48px on mobile, or tablet/desktop layout regresses), STOP immediately and report a 3-line diff proposal (file:line / measured issue / proposed single-line fix) instead of guessing.
```
