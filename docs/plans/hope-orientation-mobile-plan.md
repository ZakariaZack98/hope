# HOPE Mothers’ Orientation — Smartphone (`base` / `< 768px`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Smartphone (`390×844`, `414×896`, `375×667`) single-column stacked layout with a **vertical 3-row physician roster (`avatar left / legible text right`)**, enforcing the **hard `>= 13px` mobile legibility floor** and **high-contrast ink tokens (`#2A0D1A` / `#5C3A47`)**, keeping `Orientation` as a Server Component and preserving a **single DOM tree**.  
> **Primary target file:** `components/Orientation.tsx`  
> **Preserves existing work:** Tablet (`md:`) and desktop (`lg:`) layouts stay intact; also **fixes a pre-existing bug on line 206** where doctor name `<p>` accidentally received muted `text-[11px]` role classes.  
> **Tailwind version:** `^3.4.19` (standard Tailwind v3 utilities and arbitrary values only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Pre-Existing Bug Found During Audit

In current `components/Orientation.tsx` (lines 206–210), the **doctor name** paragraph mistakenly has the muted role classes (`text-[11px] font-medium text-[#5C4B53] md:min-h-[30px]`) instead of bold primary heading classes, while the actual `doctor.role` paragraph (line 211) lacks `md:min-h-[30px]`. **Task 2 fixes both paragraphs simultaneously.**

---

### 1.2 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`)

#### Hard Legibility Floor Verification at `390px`

- Viewport width: **`390px`**; outer padding (`px-3.5` = `28px`) → **`362px`** card outer width.
- Card padding (`p-3` = `24px`) + `border` (`2px`) → **`336px`** card inner width.
- Physician row (`p-2` = `16px`): **`320px`** row width.
- Avatar (`w-12 h-12` = `48px`) + gap (`gap-3` = `12px`) → text column width = **`260px`**.
- Line wrapping inside **`260px`** (zero copy changes!):
  - **Name + Credentials (`text-[15px] font-bold leading-tight text-[#2A0D1A]`):**
    - `Dr. Nusrat Rahman, MBBS` (~`173px`) → **1 line** (`18px`)
    - `Dr. Farhana Yasmin, MBBS, MPH` (~`209px`) → **1 line** (`18px`)
    - `Dr. Samina Chowdhury, MBBS` (~`187px`) → **1 line** (`18px`)
  - **Role (`text-[13px] leading-snug text-[#5C3A47]`):**
    - `Senior Consultant & Safeguarding Lead` (~`221px`) → **1 line** (`17px`)
    - `Adolescent Health Specialist` (~`167px`) → **1 line** (`17px`)
    - `Community Medicine Facilitator` (~`179px`) → **1 line** (`17px`)
  - **Experience & Alma Mater (`text-[13px] leading-snug text-[#5C3A47]`):**
    - `10+ years experience • Dhaka Medical College Alumna` (~`305px`) → wraps cleanly to **2 lines** (`34px`)
- **Row height:** `18 + 17 + 34 = 69px` text + `16px` (`p-2` top/bottom) = **`85px`** (or **`79px`** with `py-1.5 px-2`).

#### Budget Table at `390×844` (`100svh = 844px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Section Top Padding (`.orientation-section`) | `pt-[60px]` (`56px` header + `4px` clear gap) | `60` |
| Eyebrow Pill (`MOTHERS' ORIENTATION`) | `py-0.5` (`4`) + `14` text + `2px` border | `20` |
| Gap: Eyebrow → `<h2>` | `mb-1.5` | `6` |
| `<h2>` (2 centered lines) | `text-[23px] leading-[1.08]` × 2 lines | `50` |
| Gap: `<h2>` → Subtitle | `mb-1` | `4` |
| Subtitle (2 centered lines) | `text-[11px] leading-[1.32]` × 2 lines (`max-w-[330px]`) | `29` |
| Header Bottom Margin | `mb-2.5` (`10px`) | `10` |
| **Card 1: Session & RSVP** (`p-3`) | `12` top + `18` pill + `4` + `20` title + `6` + `26` schedule strip + `6` + `64` (4× `11px` items) + `8` + `48` CTA (`min-h-[48px]`) + `4` + `14` micro-copy + `12` bottom + `2` border | `244` |
| Gap: Card 1 → Card 2 | `gap-2.5` (`10px`) | `10` |
| **Card 2: Physicians** (`p-3`, **all text `>= 13px`**) | `12` top + `20` title + `6` + `3 × 79px` rows + `2 × 6px` gap + `6` + `26` quote pill + `12` bottom + `2` border | `333` |
| Grid Bottom Margin | `mb-2` (`8px`) | `8` |
| Bottom Reassurance Strip | `px-3 py-1.5 text-[10.5px] leading-[1.3]` | `30` |
| Section Bottom Padding | `pb-3` (`12px`) | `12` |
| **Total Section Height (excl. Footer)** | `60 + 20 + 6 + 50 + 4 + 29 + 10 + 244 + 10 + 333 + 8 + 30 + 12` | **`822`** (`840` worst-case) |
| **Vertical Slack inside `844px`** | `844 - 822` | **`+22`** (`+4` worst-case) |

#### Multi-Phone Viewport Audit

| Viewport | Height (`100svh`) | Estimated Total | Status |
| --- | ---: | ---: | --- |
| **`390×844`** (iPhone 12/13/14) | `844px` | `~822px`–`840px` | **`+4px` to `+22px` slack** — fits 1 screen at `>= 13px`! |
| **`414×896`** (iPhone XR/11/Plus) | `896px` | `~822px` | **`+74px` slack** — balanced vertically |
| **`375×667`** (iPhone SE, short viewport) | `667px` | `~840px` | Native vertical scroll fallback (`SnapSection` disables snap below `1024px`) — zero clipping, zero micro-type |

---

### 1.3 WCAG Contrast Audit (`#FFFCFD` / `#FFF8F9` Card Surface)

| Token | Hex | Contrast vs `#FFFCFD` | WCAG Rating |
| --- | --- | ---: | --- |
| Primary doctor name ink | `#2A0D1A` | `~17.3:1` | **AAA** |
| Secondary role / alumni ink | `#5C3A47` | `~8.8:1` | **AAA** |
| Primary CTA white on `#A31C52` | `#FFFFFF` / `#A31C52` | `~6.8:1` | **AA+** |

---

### 1.4 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Stacking Context Trigger | Mobile Visibility & Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` | `-z-10` | `fixed inset-0 -z-10` | Ambient blush gradient behind `#orientation`. |
| `<main>` (`SectionStage`) | `auto` (`isolate`) | `isolate` | Keeps backdrop isolated inside `<main>`. |
| `<header>` (`Navbar`) | `z-50` | `fixed top-0 z-50 backdrop-blur-md` | Fixed `h-14` (`56px`). |
| Session & Physicians Cards (`<article>`) | local (`relative`) | `backdrop-blur-sm` | Safe: no overhanging sibling badges escaping card border. |
| Physician Row Highlight (`bg-[#FFF8F9]`) | local inside card | none | Soft tint strictly on `<sm` (`sm:bg-transparent`). |
| Portrait Circle Clip | local (`overflow-hidden rounded-b-full`) | strictly on image arc | Never clips text, buttons, or focus rings. |
| RSVP Button & Focus Rings | local inside card | none | Full-width `min-h-[48px]`, no ancestor `overflow-hidden`. |
| `<Footer />` | natural flow | none | Flows naturally below `.orientation-section`. |

---

### 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Element | `base` (`< 640px`, Smartphone) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `.orientation-section` | `min-h-[100svh] pt-[60px] pb-3` | `md:pt-[70px] md:pb-4` | `lg:pt-[72px] lg:pb-8 xl:pt-20 xl:pb-10` |
| `.orientation-title` | `text-[23px] leading-[1.08]` | `md:text-[29px] md:leading-[1.1]` | `lg:text-[38px] xl:text-[48px] 2xl:text-[52px]` |
| `.orientation-grid` | `grid-cols-1 gap-2.5 mb-2` | `md:max-w-[660px] md:mx-auto md:gap-4 md:mb-4` | `lg:max-w-none lg:grid-cols-2 lg:gap-6 xl:gap-8` |
| `.orientation-card` | `rounded-[18px] p-3` | `sm:rounded-[22px] md:p-5` | `lg:p-6 xl:p-8` |
| Doctor Roster Grid | `grid-cols-1 gap-1.5` | `sm:grid-cols-3 md:gap-4` | `lg:gap-3 xl:gap-4` |
| Doctor Row Item | **`flex-row items-center gap-3 px-2 py-1.5 rounded-xl bg-[#FFF8F9] text-left`** | `sm:flex-col sm:p-0 sm:bg-transparent sm:text-center` | same centered portrait |
| Doctor Avatar | `w-12 h-12 shrink-0` (`48×48px`) | `md:w-[110px] md:h-auto md:mb-2` | `lg:w-[112px] xl:w-[134px] 2xl:w-[148px]` |
| Doctor Name + Creds | **`text-[15px] font-bold leading-tight text-[#2A0D1A]`** (inline) | `sm:text-[13px] sm:leading-[1.25]` (`<br className="hidden sm:inline" />`) | `xl:text-[14px]` |
| Doctor Role | **`text-[13px] leading-snug text-[#5C3A47]`** | `sm:text-[11px] md:min-h-[30px]` | `lg:min-h-0 xl:text-[11.5px]` |
| Doctor Exp • Alumni | **`text-[13px] leading-snug text-[#5C3A47]`** (inline) | `sm:text-[10.5px]` (`<br className="hidden sm:inline" />`) | `xl:text-[11px]` |
| RSVP CTA `<a>` | `w-full min-h-[48px] text-[13.5px]` | `md:py-2.5 md:text-[14.5px]` | `lg:py-3 xl:py-3.5 xl:text-[16px]` |

---

## 2. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Set any physician name below `text-[15px]` or any role/experience/alumni text below **`text-[13px]`** on mobile (`< 640px`).
- Add `"use client"` to `components/Orientation.tsx`.
- Duplicate `Orientation` cards, `DOCTORS`, or `SESSION_HIGHLIGHTS` or introduce horizontal carousels.
- Edit any text copy, doctor names/roles/alumni strings, image paths, alt text, or href targets.
- Modify `components/Footer.tsx`, `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/SnapSection.tsx`, `components/SectionStage.tsx`, or `components/StaggerItem.tsx`.
- Add `overflow-hidden` to any ancestor wrapping the cards, buttons, or focus rings.
- Install, upgrade, or remove any npm package.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 3. Micro-Tasks (Execute Strictly in Order)

### Task 1 — Compact Mobile Section Padding, Header & Session Card (`Card 1`)

- **File:** `components/Orientation.tsx`
- **Symbol:** `Orientation`
- **Exact replacements:**
  1. `.orientation-section` wrapper:
     ```tsx
     className="orientation-section min-h-[100svh] lg:min-h-[100dvh] flex flex-col justify-center pt-[60px] pb-3 sm:py-16 md:pt-[70px] md:pb-4 lg:pt-[72px] lg:pb-8 xl:pt-20 xl:pb-10"
     ```
  2. Inner container:
     ```tsx
     className="relative max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 w-full"
     ```
  3. `.orientation-header`:
     ```tsx
     className="orientation-header text-center max-w-4xl mx-auto mb-2.5 sm:mb-6 md:mb-5 lg:mb-6 xl:mb-8"
     ```
  4. Eyebrow pill:
     ```tsx
     className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-[#FCEAF0] border border-[#ECCBD8] text-[#5C1F38] font-semibold text-[9.5px] sm:text-[11px] xl:text-xs tracking-[0.06em] uppercase mb-1.5 sm:mb-3 md:mb-2 lg:mb-3 shadow-[0_2px_8px_rgba(147,18,72,0.06)]"
     ```
  5. `.orientation-title` (`<h2>`):
     ```tsx
     className="orientation-title font-serif font-bold text-[23px] sm:text-[36px] md:text-[29px] lg:text-[38px] xl:text-[48px] 2xl:text-[52px] text-[#5D1333] tracking-[-0.02em] leading-[1.08] md:leading-[1.1] lg:leading-[1.08] mb-1 sm:mb-2.5 md:mb-1.5 lg:mb-2.5"
     ```
  6. `.orientation-subtitle` (`<p>`):
     ```tsx
     className="orientation-subtitle text-[11px] sm:text-[15.5px] md:text-[13.5px] lg:text-[15px] xl:text-[16.5px] text-[#3D3138] leading-[1.32] sm:leading-[1.5] md:leading-[1.4] lg:leading-[1.5] max-w-[330px] sm:max-w-2xl md:max-w-[560px] lg:max-w-2xl mx-auto"
     ```
  7. `.orientation-grid`:
     ```tsx
     className="orientation-grid grid grid-cols-1 lg:grid-cols-2 gap-2.5 sm:gap-6 md:gap-4 lg:gap-6 xl:gap-8 items-stretch mb-2 sm:mb-5 md:mb-4 lg:mb-5 xl:mb-6 md:max-w-[660px] md:mx-auto lg:max-w-none lg:mx-0"
     ```
  8. **Session Card (`Card 1`)** `<article>` and inner rhythm:
     - `<article>`:
       ```tsx
       className="orientation-card h-full bg-[#FFFCFD]/95 backdrop-blur-sm rounded-[18px] sm:rounded-[22px] border border-[#F0D9E2] shadow-[0_14px_34px_-10px_rgba(147,18,72,0.10)] p-3 sm:p-6 md:p-5 lg:p-6 xl:p-8 flex flex-col text-left"
       ```
     - Badge `<span>`:
       ```tsx
       className="self-start inline-flex items-center rounded-full bg-[#F7DCE6] text-[#5D1333] px-2.5 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-[10.5px] xl:text-[11px] font-bold tracking-[0.05em] uppercase mb-1 sm:mb-3 md:mb-2 lg:mb-3"
       ```
     - Card `<h3>`:
       ```tsx
       className="orientation-card-title font-serif font-bold text-[17px] sm:text-[25px] md:text-[21px] lg:text-[23px] xl:text-[27px] text-[#1F1A24] tracking-[-0.015em] leading-[1.15] mb-1.5 sm:mb-3.5 md:mb-2.5 lg:mb-3.5"
       ```
     - Schedule & Venue Strip:
       ```tsx
       className="rounded-xl bg-[#FBF3F6] border border-[#EED8E2] px-2.5 sm:px-3.5 py-1.5 sm:py-2.5 md:py-2 lg:py-2.5 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 text-[10.5px] sm:text-[13.5px] md:text-[13px] lg:text-[13.5px] xl:text-[14px] text-[#352A31] font-medium mb-2 sm:mb-4 md:mb-3 lg:mb-4 xl:mb-5"
       ```
     - Highlights `<ul>` & `<li>`:
       ```tsx
       className="space-y-1 sm:space-y-2.5 md:space-y-1.5 lg:space-y-2.5 xl:space-y-3 mb-2 sm:mb-5 md:mb-3.5 lg:mb-5 xl:mb-6"
       ```
       ```tsx
       className="flex items-start gap-2 sm:gap-2.5 text-[11px] sm:text-[13.5px] xl:text-[15px] text-[#2F252B] leading-[1.32] sm:leading-[1.45]"
       ```
     - RSVP CTA `<a>`:
       ```tsx
       className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#A31C52] hover:bg-[#861442] text-white px-5 sm:px-6 py-2.5 lg:py-3 xl:py-3.5 text-[13.5px] sm:text-[14.5px] xl:text-[16px] font-semibold shadow-[0_12px_28px_rgba(147,18,72,0.28)] transition-colors duration-200"
       ```
     - Micro-copy `<p>`:
       ```tsx
       className="text-center text-[10px] sm:text-[11.5px] xl:text-[12.5px] text-[#5C4B53] mt-1 sm:mt-2.5 md:mt-2 lg:mt-2.5"
       ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 2 — Convert Physicians Card (`Card 2`) to Legible Vertical 3-Row Roster on `<sm` & Fix Name/Role Bug

- **File:** `components/Orientation.tsx`
- **Symbol:** `Orientation`
- **Exact replacement** of the **second `<article>`** (`Leading Physicians & Instructors`) and bottom reassurance strip:
  ```tsx
  <article className="orientation-card h-full bg-[#FFFCFD]/95 backdrop-blur-sm rounded-[18px] sm:rounded-[22px] border border-[#F0D9E2] shadow-[0_14px_34px_-10px_rgba(147,18,72,0.10)] p-3 sm:p-6 md:p-5 lg:p-6 xl:p-8 flex flex-col text-center">
    <h3 className="orientation-card-title font-serif font-bold text-[17px] sm:text-[24px] md:text-[21px] lg:text-[22px] xl:text-[25px] text-[#1F1A24] tracking-[-0.015em] leading-tight mb-1.5 sm:mb-5 md:mb-3 lg:mb-5 xl:mb-6">
      Leading Physicians &amp; Instructors
    </h3>

    {/* Vertical 3-row compact roster on mobile (<sm), 3-column portraits on sm+ */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-3 md:gap-4 lg:gap-3 xl:gap-4 items-start mb-1.5 sm:mb-5 md:mb-3 lg:mb-5 xl:mb-6">
      {DOCTORS.map((doctor) => (
        <div
          key={doctor.name}
          className="flex flex-row sm:flex-col items-center gap-3 sm:gap-0 px-2 py-1.5 sm:p-0 rounded-xl bg-[#FFF8F9] sm:bg-transparent text-left sm:text-center w-full"
        >
          <div className="orientation-doctor-circle relative shrink-0 sm:mx-auto w-12 h-12 sm:w-[112px] sm:h-auto md:w-[110px] lg:w-[112px] xl:w-[134px] 2xl:w-[148px] aspect-square mb-0 sm:mb-2.5 md:mb-2 lg:mb-2.5">
            {/* Soft pink circle backdrop behind transparent portrait */}
            <div
              className="absolute inset-x-0.5 sm:inset-x-1 bottom-0 top-1 sm:top-2 rounded-full bg-[#F9DDE8]"
              aria-hidden="true"
            />
            {/* Transparent PNG clipped along bottom circle arc */}
            <div className="absolute inset-0 overflow-hidden rounded-b-full">
              <Image
                src={doctor.imageSrc}
                alt={doctor.imageAlt}
                fill
                sizes="(max-width: 639px) 56px, 150px"
                className="object-cover object-top scale-[1.04]"
              />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-[15px] sm:text-[13px] xl:text-[14px] font-bold text-[#2A0D1A] sm:text-[#1F1A24] leading-tight sm:leading-[1.25]">
              {doctor.name} <br className="hidden sm:inline" />
              {doctor.credentials}
            </p>
            <p className="text-[13px] sm:text-[11px] xl:text-[11.5px] font-medium text-[#5C3A47] sm:text-[#5C4B53] leading-snug sm:leading-[1.35] mt-0.5 sm:mt-1 sm:max-w-[165px] sm:mx-auto md:min-h-[30px] lg:min-h-0">
              {doctor.role}
            </p>
            <p className="text-[13px] sm:text-[10.5px] xl:text-[11px] text-[#5C3A47] sm:text-[#6E5B65] leading-snug sm:leading-[1.35] mt-0.5 sm:mt-1.5">
              {doctor.experience} <br className="hidden sm:inline" />
              {doctor.almaMater}
            </p>
          </div>
        </div>
      ))}
    </div>

    {/* Bottom Quote Pill */}
    <div className="mt-auto pt-0.5 sm:pt-1 flex justify-center">
      <p className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF0F5] border border-[#EED8E2] px-3 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-[12px] xl:text-[13px] font-medium text-[#3D2531]">
        <span aria-hidden="true">💬</span>
        <span>“We’re here to answer every mother’s question.”</span>
      </p>
    </div>
  </article>
  ```
  and bottom reassurance strip `<div>`:
  ```tsx
  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl bg-white/92 backdrop-blur-sm border border-[#EED8E2] shadow-xs px-3 sm:px-5 py-1.5 sm:py-2 xl:py-2.5 text-[10.5px] sm:text-[13px] md:text-[12px] lg:text-[13px] xl:text-[13.5px] leading-[1.3] text-[#352A31] text-center"
  ```
- **Verification check:** Run `npx.cmd tsc --noEmit` — must exit with code `0`.

### Task 3 — Full Automated, Legibility & Multi-Viewport Verification

1. Run static checks:
   ```powershell
   npx.cmd tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/Orientation.tsx`.
2. Verify **computed `fontSize` hard floor at `390×844`**:
   - Doctor names (`Dr. Nusrat Rahman, MBBS`, etc.): **`15px`** bold `#2A0D1A`.
   - Doctor roles & experience/alumni: **`>= 13px`** `#5C3A47`.
   - RSVP button height: **`>= 48px`**.
   - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
3. Inspect rendered `#orientation` section at **3 exact viewports**:
   - **`390×844` (iPhone 12/13/14):** vertical 3-row physician roster renders crisply with `48×48` left avatars, legible `>= 13px` credentials, quote pill centered, and full section fitting at/near `844px` (`~822px`–`840px`).
   - **`768×1024` (portrait tablet):** 3-column centered portraits restored with **fixed bold doctor names** and aligned `md:min-h-[30px]` role baselines.
   - **`1280×800` (desktop):** side-by-side 2-column grid (`lg:grid-cols-2`) and 3-column portraits intact with zero regressions.

---

## 4. Worker Handoff Block

```text
Execute docs/plans/hope-orientation-mobile-plan.md mechanically and ONLY touch components/Orientation.tsx.

Rules:
1. Follow Tasks 1 through 3 strictly in order, copying every Tailwind class string and JSX block verbatim.
2. HARD GATE: Never drop physician names below 15px or roles/alumni below 13px on mobile (< 640px). Do NOT add "use client", do NOT duplicate DOCTORS/cards, do NOT edit copy strings, and do NOT touch Footer.tsx or Navbar/NavbarNav.
3. Run the verification check after each task.
4. If any token, class, or measurement conflicts with the repo (e.g., computed fontSize < 13px on any physician row text at 390×844, RSVP CTA < 48px, or tablet/desktop regression), STOP immediately and report a 3-line diff proposal (file:line / measured issue / proposed single-line fix) instead of guessing.
```
