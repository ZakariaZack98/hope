# HOPE Safeguarding — Tablet (`md`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Tablet (`768×1024` / `834×1194`) single-viewport layout with a **centered emblem + 2-line title + 3 stars**, a **2×2 card grid (`01`/`02` on Row 1, `03`/`04` on Row 2)** with **uniform pill/stat corners and full-width titles**, a **subtle dashed circular ring accent behind the grid**, and the **centered bottom CTA**, using a **single DOM tree**.  
> **Primary target file:** `components/Safeguarding.tsx`  
> **Tailwind version:** `^3.4.19` (standard Tailwind v3 utilities and arbitrary values only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`)

Constraint: The entire `Safeguarding` section (fixed header clearance + emblem/title/stars hub + 2×2 card grid including overhanging circular stat badges + bottom CTA + breathing room) must fit inside **one screen (`100svh`)** on portrait tablets with zero clipping or vertical overflow.

#### Budget Table at `768×1024` (`100svh = 1024px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Section Top Padding (`SnapSection`) | `md:pt-[72px]` (`56px` header + `16px` clear gap) | `72` |
| Hub: Heart-in-Hands Emblem | `md:w-12 md:h-12 mb-2` | `56` |
| Hub: `<h2>` (2 centered lines) | `md:text-[34px] leading-[1.12]` × 2 lines | `77` |
| Hub: 3 Golden Stars | `mt-2` (`8`) + `24px` center star | `32` |
| Hub → Row 1 Gap (covers `-top-5` = `20px` badge overhang) | `md:gap-y-10` (`40px`, leaving **`20px` clear** above stat badges) | `40` |
| **Row 1 Cards (`01` & `02`)** | `md:pt-[58px]` (pill + full-width title + rule) + `~110` (5–6 line desc / `88px` illu) + `26` pill + `16` bottom + `4` border | `216` |
| Row 1 → Row 2 Gap (covers Row 2 `-top-5` = `20px` badge overhang) | `md:gap-y-10` (`40px`, leaving **`20px` clear** between Row 1 bottom & Row 2 stat badges) | `40` |
| **Row 2 Cards (`03` & `04`)** | Card `03` incl. `Helplines: 999, 109, 1098.` ≈ `~16px` taller than `04`; `h-full` locks both equal | `232` |
| Row 2 → Bottom CTA Gap | `md:mt-7` | `28` |
| Bottom Policy CTA Pill | `py-2.5` (`20`) + `14px` text + border/line | `44` |
| Section Bottom Padding (`SnapSection`) | `md:pb-5` | `20` |
| **Total Section Content + Padding Height** | `72 + 56 + 77 + 32 + 40 + 216 + 40 + 232 + 28 + 44 + 20` | **`857`** |
| **Vertical Slack inside `1024px`** | `1024 - 857` (centered via `md:min-h-[100svh]` + `justify-center`) | **`+167`** |

#### Budget Check at `834×1194` (iPad Air / Pro 11" portrait)

- Total content + padding height: **`857px`**
- Remaining vertical slack (centered vertically via `justify-center`): **`+337px`** (~`168px` top/bottom)

#### Row-Height Variance Audit

- **Row 1 (`01` vs `02`):** `01` description (~108 chars, ~5 lines at `196px` text width) vs `02` description (~125 chars, ~6 lines) → `~16px` natural delta. Setting `h-full` on each card wrapper and `<article>` equalizes both cards pixel-for-pixel via CSS Grid `items-stretch`.
- **Row 2 (`03` vs `04`):** `03` description (~116 chars incl. `Helplines: 999, 109, 1098.`, ~6 lines) vs `04` (~102 chars, ~5 lines) → `~16px` natural delta. Equalized via `h-full`.

---

### 1.2 2×2 Grid, Title Width & Badge Overhang Contract at `768px`

- Viewport width: **`768px`**; container padding (`sm:px-6` = `48px` total) → **`720px` inner width**.
- Grid column gap (`md:gap-x-6` = `24px`): each card width = `(720 - 24) / 2 =` **`348px`**.
- Card interior width (`md:px-4` = `32px`, `border-2` = `4px`): **`312px`**.
- **Why full-width title on `md:`:**
  - If `<h3>` shared a row with a `104px` illustration, text width would be only `196px` → titles would wrap to 3 lines!
  - By positioning `<h3>` full-width across the top of the card on `md:` only (`md:absolute md:top-7 md:left-4 md:right-4 md:pb-1.5 md:border-b md:border-[#F1D8E2] lg:static`), **`"Written Consent & Safe Travel"`** (`~242px` at `md:text-[17px]`) and all other titles fit on **1 crisp single line** inside `312px` (`+70px` spare)!
- Below the title rule on `md:` (`md:pt-[62px]`):
  - `[Description + Pill]` (`196px` wide) | `[Illustration]` (`104×84px`, `aspect-[5/4]`, `gap-3` = `12px`).
  - `01` & `03` (`isLeft`): text **left**, illustration **right**.
  - `02` & `04` (`!isLeft`): illustration **left**, text **right** (`md:flex-row-reverse`) — so all 4 illustrations flank the center dashed ring symmetrically, matching the attached tablet reference!
- **Top Corner Ribbon Pill & Circular Stat Badge on `md:`:**
  - Reference image places the **phase pill TOP-LEFT** and the **circular stat badge TOP-RIGHT** on **ALL 4 cards** on `md:` (while desktop `lg:` keeps the mirrored dome positions).
  - Exact horizontal clearance inside `348px` card:
    - Phase pill (`left-4`, `~168px` max for `01 / PARENTAL CONSENT`): occupies `x = 16px` to `x = 184px`.
    - Circular stat badge (`right-4`, `54px` diameter): occupies `x = 278px` to `x = 332px`.
    - Clear gap between pill and stat badge: **`94px`** — **zero collision**!
  - Vertical overhang: badge at `md:-top-5` (`20px` above card border); row gap `md:gap-y-10` (`40px`) → **`20px` clear breathing room** below the hub and below Row 1 cards!
- **Single-DOM Ordering Trick (`contents` on `.safeguarding-col`):**
  - Existing code groups `[01, 03]` in `LEFT_PILLARS` and `[02, 04]` in `RIGHT_PILLARS`.
  - Making `.safeguarding-col` use **`contents lg:flex lg:flex-col`** lets all 4 cards become direct grid items on `<lg` and order cleanly:
    - Hub: `order-1 md:col-span-2 lg:col-span-1 lg:order-2`
    - `01 consent`: `order-2`
    - `02 privacy`: `order-3`
    - `03 supervision`: `order-4`
    - `04 transparency`: `order-5`
  - On `lg:` (`1024px+`), `.safeguarding-col` restores `lg:flex lg:flex-col` so the exact radial 3-column desktop layout (`[01/03] | [Hub] | [02/04]`) is **100% preserved with zero DOM duplication**!
- **Decorative Dashed Circular Ring Accent (`hidden md:block lg:hidden`):**
  - Single pure-CSS `div` centered behind the 2×2 grid: `w-[280px] h-[280px] rounded-full border-2 border-dashed border-[#DFB3C4]/80` sitting at `z-0` strictly behind the cards (`z-10`). Zero SVG aspect distortion!

---

### 1.3 Copy & Illustration Integrity Audit

- **Thumbnails (`pillar.imageSrc`):** Exact placement matches reference:
  - `01` (`Written_consent_738x599.avif`): right side inside card
  - `02` (`Unrecorded_738x605.avif`): left side inside card
  - `03` (`Female_staffs_678x548.avif`): right side inside card
  - `04` (`Parent_review_668x541.avif`): left side inside card
- **Pill chips:** Keep existing `pillText` + `pillEmoji`; `whitespace-nowrap` prevents awkward mid-chip breaks.
- **Public safety copy:** Retains official Bangladesh emergency helpline numbers **`999, 109, 1098`** already in `LEFT_PILLARS[1].description`. **Zero personal phone numbers or email addresses** anywhere.
- **Heading semantics:** One semantic `<h2>` inside the section hub; four semantic `<h3>` card titles inside `<article>` landmarks.

---

### 1.4 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Stacking Context Trigger | Behavior & Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` | `-z-10` | `fixed inset-0 -z-10` | Full-viewport ambient wash behind `#safeguarding`. |
| `<main>` (`SectionStage`) | `auto` (`isolate`) | `isolate` | Keeps backdrop isolated inside `<main>`. |
| `<header>` (`Navbar`) | `z-50` | `fixed top-0 z-50 backdrop-blur-md` | Fixed `h-14` (`56px`), always above hub & cards. |
| Desktop SVG Connector Ring (`hidden lg:flex`) | `z-0` | `StaggerItem` | Unchanged; hidden below `lg:`. |
| Tablet Dashed Ring (`hidden md:block lg:hidden`) | `z-0` | `absolute inset-0 flex items-center justify-center pointer-events-none z-0` | Pure CSS dashed circle peeking smoothly between the 4 cards. |
| Grid Container | `relative z-10` | `relative z-10` | All cards sit cleanly **above** the dashed ring. |
| Card Surface (`<article className="safeguarding-card">`) | local | `backdrop-blur-sm` | Safe: ribbon pill & stat badge are **siblings outside `<article>`**, never trapped or clipped! |
| Corner Ribbon Pill (`01 / PARENTAL CONSENT`, etc.) | `z-20` | `absolute -top-3 z-20` | Floats cleanly over top card border. |
| Circular Stat Badge (`100% REQUIRED`, etc.) | `z-20` | `absolute -top-5 z-20` | Floats cleanly over top card border (`20px` clear below row above). |
| Bottom Policy CTA (`safeguarding-cta`) | `relative z-20` | `relative z-20` | Clear above backdrop & ring. |

**Critical Flag:** Do **not** add `overflow-hidden` to `.safeguarding-section`, the grid wrapper, or the card outer `relative` wrapper — only `overflow-x-clip` on `SnapSection` (already present) and `overflow-hidden` strictly on the thumbnail `<Image>` box.

---

### 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Element | `base` (`< 768px`, Mobile) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `<SnapSection id="safeguarding">` | `py-16 sm:py-20` | `md:min-h-[100svh] md:pt-[72px] md:pb-5` | `lg:min-h-0 lg:py-24` |
| Desktop Radial SVG Ring | `hidden` | `hidden` | `lg:flex` (unchanged) |
| Tablet Dashed Circle Ring | `hidden` | `md:flex` (`w-[280px] h-[280px]`) | `lg:hidden` |
| Outer Grid | `grid-cols-1 gap-y-9` | `md:grid-cols-2 md:gap-x-6 md:gap-y-10 md:items-stretch` | `lg:grid-cols-[1fr_minmax(220px,280px)_1fr] lg:gap-4 xl:gap-6 lg:items-center` |
| `.safeguarding-col` wrappers | `contents` | `contents` | `lg:flex lg:flex-col lg:gap-9 xl:gap-11` |
| `.safeguarding-hub` | `order-1` | `md:col-span-2 md:order-1 md:py-1` | `lg:col-span-1 lg:order-2 lg:py-4` |
| Hub `<h2>` | `text-[30px] sm:text-[34px]` (2 lines) | `md:text-[34px]` (2 lines: `<br className="hidden lg:inline" />`) | `lg:text-[26px] xl:text-[32px] 2xl:text-[34px]` (3 lines) |
| Card Orders (`01` / `02` / `03` / `04`) | `order-2 / 3 / 4 / 5` | `order-2 / 3 / 4 / 5` (2×2 row-major!) | `lg:order-none` (column-grouped) |
| Card Corner Ribbon Pill (`!isLeft`) | `left-4` | `md:left-4 md:right-auto` | `lg:left-auto lg:right-5` |
| Card Circular Stat Badge (`!isLeft`) | `right-5` | `md:right-4 md:left-auto md:w-[54px] md:h-[54px]` | `lg:right-auto lg:left-[10%] lg:w-[56px] lg:h-[56px] xl:w-[66px] xl:h-[66px]` |
| Card Outer `<article>` | `rounded-[22px] px-5 pt-7 pb-5 flex-col sm:flex-row` | `md:h-full md:rounded-[20px] md:px-4 md:pt-[64px] md:pb-4 md:gap-3` | `lg:h-auto lg:px-5 lg:pt-7 lg:pb-5 xl:px-6 xl:pt-8 lg:rounded-r-[160px] / lg:rounded-l-[160px]` |
| Card `<h3>` Title | normal flow in text col | `md:absolute md:top-7 md:left-4 md:right-4 md:text-[17px] md:pb-1.5 md:mb-0` | `lg:static lg:text-[17px] xl:text-[20px] lg:pb-2 lg:mb-2` |
| Card Description | `text-[13px]` | `md:text-[11.5px] md:leading-[1.38] md:mb-2.5` | `lg:text-[12px] xl:text-[13px] lg:leading-[1.48] lg:mb-3` |
| Card Thumbnail (`safeguarding-card-illu`) | `w-[150px] sm:w-[140px]` | `md:w-[104px]` | `lg:w-[126px] xl:w-[154px]` |
| Bottom CTA (`safeguarding-cta`) | `mt-8 sm:mt-10` | `md:mt-7` | `lg:mt-10` |

---

## 2. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Duplicate `LEFT_PILLARS`, `RIGHT_PILLARS`, `SafeguardingCard`, or any `<h3>`/description text nodes.
- Edit any text copy, helpline numbers (`999, 109, 1098`), image paths, alt text, or SVG icon paths.
- Introduce any personal phone numbers or email addresses.
- Modify `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/Hero.tsx`, `components/Programme.tsx`, `components/Curriculum.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/SnapSection.tsx`, `components/SectionStage.tsx`, or `components/StaggerItem.tsx`.
- Remove or alter `ANIMATION_CONFIGS` or the desktop SVG orbital connector ring (`hidden lg:flex`).
- Add `overflow-hidden` to any ancestor wrapping the corner pills or circular stat badges.
- Install, upgrade, or remove any npm package.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 3. Micro-Tasks (Execute Strictly in Order)

### Task 1 — Add `ORDER_CLASSES` Map & Update `SafeguardingCard` in `components/Safeguarding.tsx`

- **File:** `components/Safeguarding.tsx`
- **Symbols:** `ORDER_CLASSES` (new constant right below `ANIMATION_CONFIGS`), `SafeguardingCard`
- **Exact insertion** right after `ANIMATION_CONFIGS`:
  ```tsx
  const ORDER_CLASSES: Record<string, string> = {
    consent: "order-2 lg:order-none",
    privacy: "order-3 lg:order-none",
    supervision: "order-4 lg:order-none",
    transparency: "order-5 lg:order-none",
  };
  ```
- **Exact replacements** inside `SafeguardingCard`:
  1. Outer `content` wrapper `<div>`:
     ```tsx
     <div className={`relative w-full h-full ${ORDER_CLASSES[pillar.id] ?? ""}`}>
     ```
  2. Top corner ribbon tab (`<div>`):
     ```tsx
     className={`absolute -top-3 z-20 inline-flex items-center px-3.5 py-1 rounded-full bg-[#C85A7F] text-white text-[10px] xl:text-[10.5px] font-bold tracking-[0.06em] uppercase shadow-[0_4px_12px_rgba(147,18,72,0.22)] ${
       isLeft ? "left-4 lg:left-5" : "left-4 lg:left-auto lg:right-5"
     }`}
     ```
  3. Circular stat badge (`<div className="safeguarding-stat ...">`):
     ```tsx
     className={`safeguarding-stat absolute -top-5 xl:-top-6 z-20 w-[54px] h-[54px] lg:w-[56px] lg:h-[56px] xl:w-[66px] xl:h-[66px] rounded-full bg-[#FCF1F5] border-2 border-[#C85A7F] shadow-[0_6px_16px_rgba(147,18,72,0.12)] flex flex-col items-center justify-center text-center leading-none shrink-0 ${
       isLeft
         ? "right-4 lg:right-[10%]"
         : "right-4 lg:right-auto lg:left-[10%]"
     }`}
     ```
  4. `<article className="safeguarding-card ...">`:
     ```tsx
     className={`safeguarding-card relative h-full lg:h-auto bg-[#FFFEFE]/95 backdrop-blur-sm border-2 border-[#E5B8C8] shadow-[0_14px_34px_-12px_rgba(147,18,72,0.14)] px-5 pt-7 pb-5 md:px-4 md:pt-[64px] md:pb-4 lg:px-5 lg:pt-7 lg:pb-5 xl:px-6 xl:pt-8 xl:pb-5 flex flex-col sm:flex-row items-center gap-4 md:gap-3 lg:gap-3 xl:gap-4 transition-colors duration-300 hover:border-[#C85A7F] ${
       isLeft
         ? "rounded-[22px] md:rounded-[20px] lg:rounded-l-[22px] lg:rounded-r-[160px]"
         : "rounded-[22px] md:rounded-[20px] lg:rounded-r-[22px] lg:rounded-l-[160px] sm:flex-row-reverse lg:flex-row-reverse"
     }`}
     ```
  5. `<h3 className="safeguarding-card-title ...">`:
     ```tsx
     className="safeguarding-card-title font-serif font-bold text-[19px] sm:text-[20px] md:text-[17px] lg:text-[17px] xl:text-[20px] text-[#5D1333] leading-[1.15] pb-2 md:pb-1.5 mb-2 md:mb-0 lg:pb-2 lg:mb-2 border-b border-[#F1D8E2] md:absolute md:top-7 md:left-4 md:right-4 lg:static"
     ```
  6. `<p className="safeguarding-card-desc ...">`:
     ```tsx
     className="safeguarding-card-desc text-[13px] md:text-[11.5px] lg:text-[12px] xl:text-[13px] text-[#352A31] leading-[1.48] md:leading-[1.38] lg:leading-[1.48] mb-3 md:mb-2.5 lg:mb-3"
     ```
  7. Pill badge (`<span className="safeguarding-card-pill ...">`):
     ```tsx
     className="safeguarding-card-pill self-start inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F8E9EF] border border-[#ECCBD8] text-[#5C1F38] px-3 py-1 md:px-2.5 md:py-0.5 lg:px-3 lg:py-1 text-[11px] md:text-[10.5px] lg:text-[11px] xl:text-[11.5px] font-semibold"
     ```
  8. Illustration wrapper (`<div className="safeguarding-card-illu ...">`):
     ```tsx
     className={`safeguarding-card-illu relative w-[150px] sm:w-[140px] md:w-[104px] lg:w-[126px] xl:w-[154px] aspect-[5/4] shrink-0 overflow-hidden rounded-2xl ${
       isLeft ? "lg:mr-1" : "lg:ml-1"
     }`}
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 2 — Update Section Padding & Add Tablet Dashed Circular Ring in `components/Safeguarding.tsx`

- **File:** `components/Safeguarding.tsx`
- **Symbol:** `Safeguarding`
- **Exact replacements:**
  1. `<SnapSection id="safeguarding" ...>`:
     ```tsx
     className="safeguarding-section bg-transparent py-16 sm:py-20 md:min-h-[100svh] md:pt-[72px] md:pb-5 lg:min-h-0 lg:py-24 flex flex-col justify-center overflow-x-clip"
     ```
  2. Directly **after** the desktop connector `</StaggerItem>` (`hidden lg:flex`) and **before** the grid `<div>`, insert:
     ```tsx
     {/* Tablet Decorative Dashed Circular Ring Accent (md only) */}
     <div
       className="pointer-events-none hidden md:flex lg:hidden items-center justify-center absolute inset-x-0 bottom-0 top-[210px] z-0"
       aria-hidden="true"
     >
       <div className="w-[280px] h-[280px] rounded-full border-2 border-dashed border-[#DFB3C4]/80" />
     </div>
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 3 — Apply Single-DOM 2×2 Grid, `contents` Column Flattening & 2-Line Tablet Title

- **File:** `components/Safeguarding.tsx`
- **Symbol:** `Safeguarding`
- **Exact replacements:**
  1. Main grid wrapper (`<div className="relative z-10 grid ...">`):
     ```tsx
     className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_minmax(220px,280px)_1fr] xl:grid-cols-[1fr_minmax(250px,320px)_1fr] gap-y-9 md:gap-x-6 md:gap-y-10 lg:gap-4 xl:gap-6 items-stretch lg:items-center"
     ```
  2. Left column wrapper (`LEFT_PILLARS.map`):
     ```tsx
     className="safeguarding-col contents lg:flex lg:flex-col lg:gap-9 xl:gap-11 lg:order-1"
     ```
  3. Right column wrapper (`RIGHT_PILLARS.map`):
     ```tsx
     className="safeguarding-col contents lg:flex lg:flex-col lg:gap-9 xl:gap-11 lg:order-3"
     ```
  4. Center hub wrapper (`<div className="safeguarding-hub ...">`):
     ```tsx
     className="safeguarding-hub order-1 md:col-span-2 lg:col-span-1 lg:order-2 flex flex-col items-center justify-center text-center px-2 py-2 md:py-1 lg:py-4 relative"
     ```
  5. Hub `<h2>` (2 lines on `<lg`, 3 lines on `lg+`):
     ```tsx
     <h2 className="safeguarding-title font-serif font-bold text-[30px] sm:text-[34px] md:text-[34px] lg:text-[26px] xl:text-[32px] 2xl:text-[34px] text-[#5D1333] tracking-[-0.02em] leading-[1.12]">
       Child safeguarding,
       <br />
       privacy &amp; <br className="hidden lg:inline" />
       parent trust
     </h2>
     ```
  6. Stars wrapper (`<StaggerItem order={1} exitOrder={3} preset="fadeScale" className="mt-3 ...">`):
     ```tsx
     className="mt-2 lg:mt-3 flex items-center justify-center gap-2"
     ```
  7. Bottom CTA wrapper (`safeguarding-cta`):
     ```tsx
     className="safeguarding-cta relative z-20 mt-8 sm:mt-10 md:mt-7 lg:mt-10 flex justify-center"
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 4 — Verify No Unintended `overflow-hidden` & Run Full Checks

1. Run static checks:
   ```powershell
   npx.cmd tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/Safeguarding.tsx`.
2. Visually inspect `#safeguarding` at **3 exact viewports** (plus `834×1194` portrait tablet):
   - **`768×1024` (portrait tablet):**
     - Emblem + 2-line title + 3 stars centered above the **2×2 grid** (`01` | `02` on Row 1, `03` | `04` on Row 2).
     - All 4 cards fit inside `1024px` height alongside header and bottom CTA (`~857px` total, zero scroll/clipping).
     - Corner pills all **top-left**, circular stat badges all **top-right**, zero overlap with adjacent borders or hub.
     - Card `01`/`02` bottom edges align evenly; card `03`/`04` bottom edges align evenly.
     - Subtle dashed circular ring peeks smoothly behind the grid gap.
     - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - **`1024×768` & `1280×800` (desktop):**
     - Radial 3-column layout (`[01/03] | [Hub] | [02/04]`), mirrored D-dome cards, mirrored pill/stat badges, and solid/dashed SVG orbital ring render identically to before.
     - Tablet dashed ring is hidden (`lg:hidden`).
     - Zero horizontal overflow.

---

## 4. Worker Handoff Block

```text
Execute docs/plans/hope-safeguarding-tablet-plan.md mechanically and ONLY touch components/Safeguarding.tsx.

Rules:
1. Follow Tasks 1 through 4 strictly in order, copying every Tailwind class string verbatim.
2. Do NOT duplicate cards/pillars/text, do NOT edit copy/helpline numbers/image paths, do NOT alter desktop SVG orbital ring or ANIMATION_CONFIGS, and do NOT install packages.
3. Run the verification check after each task.
4. If any token, class, or measurement conflicts with the repo (e.g., total height > 1024px at 768×1024, title wraps to 2 lines inside a tablet card, badge overlaps hub or Row 1, or desktop 3-column radial layout regresses), STOP immediately and report a 3-line diff proposal (file:line / measured issue / proposed single-line fix) instead of guessing.
```
