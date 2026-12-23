# HOPE Mothers’ Orientation — Tablet (`md`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Tablet (`768×1024` / `834×1194`) single-viewport layout with **centered eyebrow + 1-line serif title + subtitle**, **2 vertically stacked full-width cards** (`UPCOMING SESSION` + `Leading Physicians & Instructors` with 3-column portraits and aligned quote pill), and the **centered fallback reassurance note**, using a **single DOM tree** and keeping `Orientation` as a Server Component.  
> **Primary target file:** `components/Orientation.tsx`  
> **Tailwind version:** `^3.4.19` (standard Tailwind v3 utilities and arbitrary values only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`)

Constraint: The entire `Orientation` section band (`.orientation-section`, excluding `<Footer />` which flows naturally beneath on scroll) must fit cleanly inside **one portrait tablet screen (`100svh = 1024px`)** with zero clipping of the RSVP button or doctor quote pill.

#### Budget Table at `768×1024` (`100svh = 1024px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Section Top Padding (`.orientation-section`) | `md:pt-[70px]` (`56px` header + `14px` clear gap) | `70` |
| Eyebrow Pill (`MOTHERS' ORIENTATION`) | `py-1` (`8`) + `14` text + `2px` border | `24` |
| Gap: Eyebrow → `<h2>` | `mb-2` | `8` |
| `<h2>` (1 crisp single line!) | `md:text-[29px] leading-[1.1]` | `33` |
| Gap: `<h2>` → Subtitle | `mb-1.5` | `6` |
| Subtitle (2 centered lines) | `md:text-[13.5px] leading-[1.4]` × 2 lines (`max-w-[560px]`) | `38` |
| Header Bottom Margin | `md:mb-5` | `20` |
| **Card 1: Session & RSVP** (`md:p-5`) | `20` top + `22` pill + `8` `mb-2` + `26` title + `10` `mb-2.5` + `38` schedule strip + `12` `mb-3` + `94` (4× `13px` items + `3×6` gap) + `14` `mb-3.5` + `48` CTA (`min-h-[48px]`) + `8` `mt-2` + `16` micro-copy + `20` bottom + `2` border | `338` |
| Gap: Card 1 → Card 2 | `md:gap-4` (`16px`) | `16` |
| **Card 2: Leading Physicians** (`md:p-5`) | `20` top + `26` title + `12` `mb-3` + `110` portrait + `8` `mb-2` + `34` name/creds + `4` + `30` role (`min-h-[30px]`) + `4` + `28` exp/alma + `12` `mb-3` + `30` quote pill + `20` bottom + `2` border | `340` |
| Grid Bottom Margin | `md:mb-4` | `16` |
| Bottom Reassurance Strip | `px-4 py-2 text-[12px]` (1 single line!) | `36` |
| Section Bottom Padding | `md:pb-4` | `16` |
| **Total Section Height (excl. Footer)** | `70 + 24 + 8 + 33 + 6 + 38 + 20 + 338 + 16 + 340 + 16 + 36 + 16` | **`961`** |
| **Vertical Slack inside `1024px`** | `1024 - 961` (centered via `min-h-[100svh]` + `justify-center`) | **`+63`** |

#### Budget Check at `834×1194` (iPad Air / Pro 11" portrait)

- Total content + padding height: **`961px`**
- Remaining vertical slack (centered vertically via `justify-center`): **`+233px`** (~`116px` top/bottom)

---

### 1.2 Physician Roster & Portrait Grid Audit (`768px` – `1023px`)

- Inner container width (`sm:px-6` = `48px` total): **`720px`**.
- Centered card stack (`md:max-w-[660px] md:mx-auto lg:max-w-none`): **`660px`** card outer width (`54px` margin each side).
- Card interior width: `660 - 2 (border) - 40 (md:px-5) =` **`618px`**.
- **3-column portrait grid (`sm:grid-cols-3 md:gap-4`):**
  - Each column width: `(618 - 32) / 3 =` **`195px`**.
  - Avatar (`md:w-[110px] aspect-square`): **`110×110px`** circle (`42.5px` balanced horizontal margin per side).
  - Name line (`Dr. Samina Chowdhury,` = 21 chars at `13px` bold): `~145px` → **1 line** (`<br />` places `MBBS` / `MBBS, MPH` evenly on line 2).
  - Role line (`max-w-[165px] md:min-h-[30px]`): keeps `experience` and `almaMater` lines **horizontally aligned across all 3 doctors** even though Dr. Nusrat's role wraps to 2 lines while Dr. Farhana & Dr. Samina stay on 1 line!
  - Quote pill (`"We’re here to answer every mother’s question."`): centered cleanly with `mt-auto pt-1`.

---

### 1.3 Session Card & Badge Wrapping Contract

- **Schedule & Venue Strip** (`590px` inner width inside `618px` card):
  - `Friday, 4:00 PM – 5:15 PM` (~`220px`) + `Live Online & Dhaka Center (Hybrid)` (~`270px`) + `gap-x-4` (`16px`) = **`~506px`** → stays cleanly on **1 single row** (`+84px` spare).
- **4 Session Highlights:** `md:space-y-1.5 lg:space-y-2.5 xl:space-y-3` at `md:text-[13.5px]` — all 4 rows stay on **1 single line** each inside `618px`.
- **Primary RSVP CTA (`Reserve Your Seat (Free RSVP) →`):**
  - `w-full min-h-[48px] md:py-2.5 lg:py-3 xl:py-3.5` — satisfies strict **`48px` accessible tap target**.

---

### 1.4 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Stacking Context Trigger | Behavior & Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` | `-z-10` | `fixed inset-0 -z-10` | Ambient blush gradient behind `#orientation`. |
| `<main>` (`SectionStage`) | `auto` (`isolate`) | `isolate` | Keeps backdrop isolated inside `<main>`. |
| `<header>` (`Navbar`) | `z-50` | `fixed top-0 z-50 backdrop-blur-md` | Fixed `h-14` (`56px`). |
| Session & Physicians Cards (`<article>`) | local (`relative`) | `backdrop-blur-sm` | Safe: no overhanging sibling badges escaping card border. |
| Portrait Circle Clip | local (`overflow-hidden rounded-b-full`) | `overflow-hidden` strictly on image arc | Clips only the `<Image>` bottom arc — never clips buttons or focus rings. |
| RSVP Button & Focus Rings | local inside card | none | No `overflow-hidden` on `<article>`, grid wrapper, or `<SnapSection>`. |
| `<Footer />` | natural flow | none | Flows naturally below `.orientation-section`. |

---

### 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Element | `base` (`< 768px`, Mobile) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `.orientation-section` | `py-16 sm:py-20` | `md:min-h-[100svh] md:pt-[70px] md:pb-4` | `lg:pt-[72px] lg:pb-8 xl:pt-20 xl:pb-10` |
| `.orientation-header` | `mb-7` | `md:mb-5` | `lg:mb-6 xl:mb-8` |
| `.orientation-title` | `text-[30px] sm:text-[36px]` | `md:text-[29px] md:leading-[1.1]` (1 line!) | `lg:text-[38px] xl:text-[48px] 2xl:text-[52px]` |
| `.orientation-subtitle` | `text-[14px] sm:text-[15.5px]` | `md:text-[13.5px] md:leading-[1.4] md:max-w-[560px]` | `lg:text-[15px] xl:text-[16.5px] lg:max-w-2xl` |
| `.orientation-grid` | `grid-cols-1 gap-6 mb-5` | `md:max-w-[660px] md:mx-auto md:gap-4 md:mb-4` | `lg:max-w-none lg:mx-0 lg:grid-cols-2 lg:gap-6 xl:gap-8 lg:mb-5 xl:mb-6` |
| `.orientation-card` | `p-6` | `md:p-5` | `lg:p-6 xl:p-8` |
| `.orientation-card-title` | `text-[22px] sm:text-[25px]` | `md:text-[21px]` | `lg:text-[23px] xl:text-[27px]` |
| `.orientation-doctor-circle` | `w-[124px] sm:w-[112px]` | `md:w-[110px] md:mb-2` | `lg:w-[112px] xl:w-[134px] 2xl:w-[148px]` |
| Doctor Role `<p>` | no min-height | `md:min-h-[30px]` (aligns all 3 baselines!) | `lg:min-h-0` |
| RSVP CTA `<a>` | `w-full min-h-[48px]` | `w-full min-h-[48px] md:py-2.5` | `lg:py-3 xl:py-3.5` |
| Reassurance Strip | `text-[12px] px-4 py-2` | `md:text-[12px] md:py-2` | `lg:text-[13px] xl:text-[13.5px] xl:py-2.5` |

---

## 2. Explicit Notes & Decision Gates (Do Not Guess)

1. **Copy discrepancy between current repo and reference image:** Keep existing repo copy (`16-week curriculum`, `16-week chapters`) untouched until the user approves a separate copy-sync task.
2. **Server Component rule:** `components/Orientation.tsx` is a Server Component (no `"use client"`). **Do NOT add `"use client"`** to it.
3. **Personal contact info rule:** Never introduce personal phone numbers or email addresses in public UI copy.
4. **Keep `<Footer />`:** Do not remove or modify `<Footer />` rendering inside `Orientation.tsx`.

---

## 3. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Add `"use client"` to `components/Orientation.tsx`.
- Duplicate `Orientation` cards, `DOCTORS`, or `SESSION_HIGHLIGHTS` into separate tablet/desktop DOM trees.
- Edit any text copy, doctor profiles, image paths, alt text, or href targets.
- Modify `components/Footer.tsx`, `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/SnapSection.tsx`, `components/SectionStage.tsx`, or `components/StaggerItem.tsx`.
- Add `overflow-hidden` to any ancestor wrapping the cards, buttons, or focus rings.
- Install, upgrade, or remove any npm package.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 4. Micro-Tasks (Execute Strictly in Order)

### Task 1 — Update Section Padding, Header & Card Grid Container in `components/Orientation.tsx`

- **File:** `components/Orientation.tsx`
- **Symbol:** `Orientation`
- **Exact replacements:**
  1. `<div className="orientation-section ...">`:
     ```tsx
     className="orientation-section min-h-[100dvh] md:min-h-[100svh] lg:min-h-[100dvh] flex flex-col justify-center py-16 sm:py-20 md:pt-[70px] md:pb-4 lg:pt-[72px] lg:pb-8 xl:pt-20 xl:pb-10"
     ```
  2. `<div className="orientation-header ...">`:
     ```tsx
     className="orientation-header text-center max-w-4xl mx-auto mb-7 md:mb-5 lg:mb-6 xl:mb-8"
     ```
  3. Eyebrow pill (`inline-flex items-center gap-1.5 px-3.5 py-1 ...`):
     ```tsx
     className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FCEAF0] border border-[#ECCBD8] text-[#5C1F38] font-semibold text-[11px] xl:text-xs tracking-[0.06em] uppercase mb-3 md:mb-2 lg:mb-3 shadow-[0_2px_8px_rgba(147,18,72,0.06)]"
     ```
  4. `<h2 className="orientation-title ...">`:
     ```tsx
     className="orientation-title font-serif font-bold text-[30px] sm:text-[36px] md:text-[29px] lg:text-[38px] xl:text-[48px] 2xl:text-[52px] text-[#5D1333] tracking-[-0.02em] leading-[1.08] md:leading-[1.1] lg:leading-[1.08] mb-2.5 md:mb-1.5 lg:mb-2.5"
     ```
  5. `<p className="orientation-subtitle ...">`:
     ```tsx
     className="orientation-subtitle text-[14px] sm:text-[15.5px] md:text-[13.5px] lg:text-[15px] xl:text-[16.5px] text-[#3D3138] leading-[1.5] md:leading-[1.4] lg:leading-[1.5] max-w-2xl md:max-w-[560px] lg:max-w-2xl mx-auto"
     ```
  6. `<div className="orientation-grid ...">`:
     ```tsx
     className="orientation-grid grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-4 lg:gap-6 xl:gap-8 items-stretch mb-5 md:mb-4 lg:mb-5 xl:mb-6 md:max-w-[660px] md:mx-auto lg:max-w-none lg:mx-0"
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 2 — Tighten Tablet Session Card (`Card 1`) Rhythm & Accessible `48px` RSVP CTA

- **File:** `components/Orientation.tsx`
- **Symbol:** `Orientation`
- **Exact replacements** inside the **left / first `<article>`**:
  1. `<article className="orientation-card ...">`:
     ```tsx
     className="orientation-card h-full bg-[#FFFCFD]/95 backdrop-blur-sm rounded-[22px] border border-[#F0D9E2] shadow-[0_14px_34px_-10px_rgba(147,18,72,0.10)] p-6 md:p-5 lg:p-6 xl:p-8 flex flex-col text-left"
     ```
  2. Badge `<span>` (`UPCOMING SESSION`):
     ```tsx
     className="self-start inline-flex items-center rounded-full bg-[#F7DCE6] text-[#5D1333] px-3 py-1 text-[10.5px] xl:text-[11px] font-bold tracking-[0.05em] uppercase mb-3 md:mb-2 lg:mb-3"
     ```
  3. Card `<h3>`:
     ```tsx
     className="orientation-card-title font-serif font-bold text-[22px] sm:text-[25px] md:text-[21px] lg:text-[23px] xl:text-[27px] text-[#1F1A24] tracking-[-0.015em] leading-[1.15] mb-3.5 md:mb-2.5 lg:mb-3.5"
     ```
  4. Schedule & Venue Strip:
     ```tsx
     className="rounded-xl bg-[#FBF3F6] border border-[#EED8E2] px-3.5 py-2.5 md:py-2 lg:py-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] sm:text-[13.5px] md:text-[13px] lg:text-[13.5px] xl:text-[14px] text-[#352A31] font-medium mb-4 md:mb-3 lg:mb-4 xl:mb-5"
     ```
  5. Highlights `<ul>`:
     ```tsx
     className="space-y-2.5 md:space-y-1.5 lg:space-y-2.5 xl:space-y-3 mb-5 md:mb-3.5 lg:mb-5 xl:mb-6"
     ```
  6. RSVP CTA `<a>`:
     ```tsx
     className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#A31C52] hover:bg-[#861442] text-white px-6 py-3 md:py-2.5 lg:py-3 xl:py-3.5 text-[14.5px] xl:text-[16px] font-semibold shadow-[0_12px_28px_rgba(147,18,72,0.28)] transition-colors duration-200"
     ```
  7. Micro-copy `<p>` under RSVP CTA:
     ```tsx
     className="text-center text-[11.5px] xl:text-[12.5px] text-[#5C4B53] mt-2.5 md:mt-2 lg:mt-2.5"
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 3 — Align Tablet Physicians Card (`Card 2`) & Bottom Reassurance Strip

- **File:** `components/Orientation.tsx`
- **Symbol:** `Orientation`
- **Exact replacements** inside the **right / second `<article>`** and bottom banner:
  1. `<article className="orientation-card ...">`:
     ```tsx
     className="orientation-card h-full bg-[#FFFCFD]/95 backdrop-blur-sm rounded-[22px] border border-[#F0D9E2] shadow-[0_14px_34px_-10px_rgba(147,18,72,0.10)] p-6 md:p-5 lg:p-6 xl:p-8 flex flex-col text-center"
     ```
  2. Card `<h3>`:
     ```tsx
     className="orientation-card-title font-serif font-bold text-[22px] sm:text-[24px] md:text-[21px] lg:text-[22px] xl:text-[25px] text-[#1F1A24] tracking-[-0.015em] leading-tight mb-5 md:mb-3 lg:mb-5 xl:mb-6"
     ```
  3. Doctor grid wrapper:
     ```tsx
     className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-3 md:gap-4 lg:gap-3 xl:gap-4 items-start mb-5 md:mb-3 lg:mb-5 xl:mb-6"
     ```
  4. Doctor circle wrapper (`orientation-doctor-circle`):
     ```tsx
     className="orientation-doctor-circle relative mx-auto w-[124px] sm:w-[112px] md:w-[110px] lg:w-[112px] xl:w-[134px] 2xl:w-[148px] aspect-square mb-2.5 md:mb-2 lg:mb-2.5"
     ```
  5. Doctor role `<p>` (aligns all 3 experience/alumni baselines cleanly on `md:`):
     ```tsx
     className="text-[11px] xl:text-[11.5px] font-medium text-[#5C4B53] leading-[1.35] mt-1 max-w-[165px] md:min-h-[30px] lg:min-h-0"
     ```
  6. Bottom reassurance strip `<div>`:
     ```tsx
     className="inline-flex items-center gap-2 rounded-2xl bg-white/92 backdrop-blur-sm border border-[#EED8E2] shadow-xs px-4 sm:px-5 py-2 xl:py-2.5 text-[12px] sm:text-[13px] md:text-[12px] lg:text-[13px] xl:text-[13.5px] text-[#352A31] text-center"
     ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 4 — Full Automated & Multi-Viewport Verification

1. Run static checks:
   ```powershell
   npx.cmd tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/Orientation.tsx`.
2. Inspect rendered `#orientation` section at **3 exact viewports** (plus `834×1194` portrait tablet):
   - **`768×1024` (portrait tablet):**
     - `.orientation-section` (header + both stacked cards + reassurance strip) fits cleanly inside **`1024px`** (`~961px`, **`+63px` slack**).
     - `<h2>` stays on **1 crisp centered line**.
     - Schedule strip stays on **1 crisp horizontal row**.
     - All 3 doctor portraits align evenly; experience/alumni lines share the exact same horizontal baseline.
     - RSVP CTA measures **`>= 48px` tall**; quote pill centered with clean margin.
     - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - **`1024×768` & `1280×800` (desktop):**
     - Side-by-side 2-column grid (`lg:grid-cols-2`) intact, equal card heights, `<Footer />` still scrolls cleanly underneath.
     - Zero horizontal overflow and zero portrait/CTA clipping.

---

## 5. Worker Handoff Block

```text
Execute docs/plans/hope-orientation-tablet-plan.md mechanically and ONLY touch components/Orientation.tsx.

Rules:
1. Follow Tasks 1 through 4 strictly in order, copying every Tailwind class string verbatim.
2. Do NOT add "use client", do NOT duplicate cards/DOCTORS/SESSION_HIGHLIGHTS, do NOT edit copy/doctor profiles/image paths, do NOT touch Footer.tsx or Navbar/NavbarNav, and do NOT install packages.
3. Run the verification check after each task.
4. If any token, class, or measurement conflicts with the repo (e.g., total height > 1024px at 768×1024, h2 wraps to 2 lines at 768px, doctor baselines misalign, RSVP CTA < 48px, or desktop 2-column layout regresses), STOP immediately and report a 3-line diff proposal (file:line / measured issue / proposed single-line fix) instead of guessing.
```
