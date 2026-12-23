# HOPE Hero — Tablet (`md`) Implementation Plan

> **Status:** Ready for deterministic execution by a Flash worker  
> **Scope:** Tablet (`768×1024` / `834×1194`) single-viewport hero layout matching the attached portrait tablet reference, using a **single DOM tree**.  
> **Primary target file:** `components/Hero.tsx`  
> **Tailwind version:** `^3.4.19` (use standard Tailwind v3 arbitrary values and utility classes only; do **not** use Tailwind v4 syntax)  
> **Next.js / Motion:** Next.js `^16.5.3` (App Router), React `^19.3.1`, `motion` `^15.0.3` (`motion/react`)

---

## 1. Pre-Execution Reasoning & Calculations

### 1.1 Viewport Budget Math (`768×1024` and `834×1194`)

Constraint: The entire hero section (header + eyebrow + `<h1>` + illustration + floating chips + docked summary card + bottom breathing room) must fit inside **one screen (`100svh`)** on portrait tablets without vertical clipping or scrolling.

#### Budget Table at `768×1024` (`100svh = 1024px`)

| Element | Tailwind Classes / Formula | Height (px) |
| --- | --- | ---: |
| Fixed Header (`components/Navbar.tsx`) | `h-14` (`3.5rem`) | `56` |
| Hero Top Padding (`SnapSection`) | `md:pt-[76px]` (`56px` header + `20px` clear gap) | `76` |
| Eyebrow Pill (`Pill variant="badge" size="md"`) | `py-1.5` (`12px`) + `text-xs leading-4` (`16px`) + `2px` border | `30` |
| Gap: Eyebrow → `<h1>` | `md:mt-6` | `24` |
| Stacked Serif `<h1>` (3 paired lines) | `md:text-[52px] md:leading-[1.06]` → `3 × (52 × 1.06) = 165.36` | `166` |
| Gap: `<h1>` → Illustration Frame | `md:gap-9` | `36` |
| Illustration Frame (`md:w-[496px]`, `aspect-[4/3]`) | Inner `486 × 0.75 = 364.5` + `p-1` (`8`) + `border` (`2`) | `375` |
| Docked Card Overlap | `md:-mt-8` | `-32` |
| Docked Summary Card (`md:w-[536px]`, `md:p-6`) | `24` top + 3-line body (`14 × 1.55 × 3 ≈ 65`) + `16` (`mt-4`) + inner box (`14` + `16` + `10` + `36` + `14` = `90`) + `24` bottom + `2` border | `221` |
| Hero Bottom Padding (`SnapSection`) | `md:pb-6` | `24` |
| **Total Section Content + Padding Height** | `76 + 30 + 24 + 166 + 36 + 375 - 32 + 221 + 24` | **`920`** |
| **Vertical Slack inside `1024px`** | `1024 - 920` (centered vertically by `md:min-h-[100svh]` + `justify-center`) | **`+104`** |

#### Budget Check at `834×1194` (`100svh = 1194px`)

- Total content + padding height: **`920px`**
- Viewport height: **`1194px`**
- Remaining vertical slack (balanced above/below via `justify-center`): **`+274px`** (~`137px` top/bottom visual margin)

#### Horizontal Floating Chip Bounds Check at `768px` (Strictest Tablet Width)

- Illustration frame: `md:w-[496px]` centered → occupies `x = 136px` to `x = 632px` (`136px` gutter on each side).
- Left Floating Pill (`Doctor-Led`, `~122px` wide) at `md:-left-[52px]`:
  - Left edge: `136 - 52 = 84px` (**`+84px` clear of left viewport edge — zero clipping**).
  - Overhangs `52px` outside frame; `70px` overlaps inside frame.
- Right Floating Pill (`Class 8–9`, `~118px` wide; or `Classes 8–12`, `~136px` wide) at `md:-right-[52px]`:
  - Right edge: `632 + 52 = 684px` (**`+84px` clear of `768px` right edge — zero clipping**).
- Docked Summary Card: `md:w-[536px]` centered → occupies `x = 116px` to `x = 652px` (**`+20px` wider than illustration on each side, matching the reference**; `116px` safe margin each side).
- Decorative pink blob (`w-[70%] h-[138%] rotate-[30deg]`):
  - Top arc peeks gently behind `"Inspire Change."` (`z-0` inside `md:z-10` photo wrapper vs `relative z-20` headline column).
  - Bottom arc tucks cleanly behind the docked summary card (`z-20`).

---

### 1.2 Typography Scale & Line-Break Audit

On desktop (`lg:`), the headline wraps into **6 single-word lines** (`Learn` / `Health.` / `Build` / `Confidence.` / `Inspire` / `Change.`).  
On tablet (`md:`) and mobile (`base`), the reference image requires **3 paired lines**, centered:

1. `Learn` (`#1F1A24`) + `Health.` (`#931248`)
2. `Build` (`#1F1A24`) + `Confidence.` (`#931248`)
3. `Inspire` (`#1F1A24`) + `Change.` (`#931248`) + `<HeadlineSparkleIcon />`

Width check for widest line (`"Build Confidence."`, 17 chars, Playfair Display Bold 700, `tracking-[-0.02em]`, avg glyph advance `~0.49em`):

- At `390px` mobile (`text-[36px]`): `17 × 0.49 × 36 ≈ 300px` → fits inside `358px` (`390 - 32px` padding). **Zero mid-phrase wrap.**
- At `640px` (`sm:text-[44px]`): `17 × 0.49 × 44 ≈ 367px` → fits comfortably.
- At `768px` tablet (`md:text-[52px]`): `17 × 0.49 × 52 ≈ 433px` → fits inside `704px` (`768 - 64px` padding) with **`+271px` spare**. **Zero unexpected wrap.**
- At `1024px+` desktop (`lg:text-[46px] xl:text-[56px] 2xl:text-[62px]`): each inner word span switches to `lg:block`, restoring the exact **6-line desktop stack** with **one single DOM tree**.

Line height: `leading-[1.06] lg:leading-[1.03]`.

---

### 1.3 Layer & Stacking Contract (`z-index` Table)

| Element / Layer | `z-index` Classes | Stacking Context Trigger | Behavior & Backdrop-Blur / Transform Notes |
| --- | --- | --- | --- |
| `HomepageBackdrop` (`components/HomepageBackdrop.tsx`) | `-z-10` | `fixed inset-0 -z-10` | Full-viewport blush gradient. `overflow-hidden` is safe here (decorative backdrop only). |
| `<main>` (`components/SectionStage.tsx`) | `auto` (`isolate`) | `isolate` | Keeps `HomepageBackdrop` (`-z-10`) behind sections without falling behind `<body>`. |
| `<header>` (`components/Navbar.tsx`) | `z-50` | `fixed top-0 z-50 backdrop-blur-md` | Always above hero content, floating chips, and card. Fixed height `h-14` (`56px`). |
| Left Column (`Eyebrow + <h1>`) | `relative z-20` | `relative z-20` | Adding `relative` guarantees `"Inspire Change."` renders **above** the upward arc of the pink capsule blob. |
| Center Photo Wrapper (`StaggerItem order={2}`) | `relative z-20 md:z-10 lg:z-20` | `relative z-*` (and `motion.div` `transform` on `lg:`) | **On `md:`**: `md:z-10` puts illustration & blob **behind** the docked summary card (`md:z-20`). **On `lg:`**: `lg:z-20` keeps illustration **in front of** the right card (`lg:z-10`). |
| ↳ Tilted Pink Capsule Blob | `z-0` (local) | `motion.div` `transform` | Bounded inside Photo SC. Never leaks above headline (`z-20`) or card (`md:z-20`). |
| ↳ Tilted Translucent Rounded Frame | `z-[1]` (local) | `motion.div` `transform` | Hidden on `<sm`, visible on `sm+` (`hidden sm:flex`). |
| ↳ White-Framed Hero Illustration | `z-10` (local) | `relative z-10` | Inner `overflow-hidden` is **strictly** on the `aspect-[4/3]` `<Image>` wrapper so sibling pills are never clipped. |
| ↳ Floating Pills (`Doctor-Led`, `Class 8–9`) | `z-30` (local) | `motion.div` `transform` + `backdrop-blur-md` inside `Pill` | Positioned at `top-[17%]` (~`64px` from top of `375px` frame). Vertical gap to card top (`-mt-8`, bottom `32px`) is `~280px` → **zero collision**. |
| Summary Card Wrapper (`StaggerItem order={3}`) | `relative z-10 md:z-20 lg:z-10` | `relative z-*` + inner `backdrop-blur-md` | **On `md:`**: sits **in front of** the bottom `32px` of the illustration frame (`md:-mt-8`). **On `lg:`**: sits **behind** the right edge of the illustration (`lg:-ml-10`). |

**Important Stacking Flag:** `backdrop-blur-md` on `Navbar`, `Pill`, and the summary card inner `<div>` creates local stacking contexts. Because none of those elements contain overhanging children that need to escape above siblings, none of them break the table above. Do **not** add `overflow-hidden`, `filter`, or `transform` to the flex row/column container wrapping the photo and summary card.

---

### 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`)

| Element | `base` (`< 768px`) | `md` (`768px – 1023px`, Tablet) | `lg` (`≥ 1024px`, Desktop) |
| --- | --- | --- | --- |
| `<SnapSection id="hero">` | `pt-20 pb-12` | `md:min-h-[100svh] md:pt-[76px] md:pb-6` | `lg:min-h-0 lg:pt-[72px] lg:pb-8 xl:pt-20 xl:pb-10` |
| Outer Flex Layout | `flex-col items-center gap-8` | `md:gap-9` | `lg:flex-row lg:items-center lg:justify-between lg:gap-4 xl:gap-6` |
| Left Column Alignment | `w-full text-center` | `md:text-center` | `lg:w-auto lg:text-left` |
| Eyebrow `<Pill>` | centered via parent `text-center` | centered via parent `md:text-center` | left-aligned via `lg:text-left` |
| `<h1>` Size & Wrapping | `text-[36px] sm:text-[44px] leading-[1.06]`, 3 paired lines | `md:text-[52px] md:leading-[1.06]`, 3 paired lines | `lg:text-[46px] xl:text-[56px] 2xl:text-[62px] lg:leading-[1.03]`, 6 stacked lines (`lg:block`) |
| Center + Right Wrapper | `flex-col items-center w-full` | `md:flex-col md:items-center` | `lg:flex-row lg:items-start lg:justify-end lg:w-auto` |
| Photo `StaggerItem` | `z-20 w-full max-w-[420px] sm:max-w-[460px]` | `md:z-10 md:max-w-none md:w-[496px]` | `lg:z-20 lg:w-[400px] xl:w-[500px] 2xl:w-[580px]` |
| Left Floating Pill | `-left-2 sm:-left-9 top-[17%]` | `md:-left-[52px] md:top-[17%]` | `lg:-left-11 xl:-left-12` |
| Right Floating Pill | `-right-2 sm:-right-8 top-[17%]` | `md:-right-[52px] md:top-[17%]` | `lg:-right-10 xl:-right-11` |
| Summary Card `StaggerItem` | `z-10 w-full max-w-[440px] mt-5` | `md:z-20 md:max-w-none md:w-[536px] md:-mt-8` | `lg:z-10 lg:w-[300px] xl:w-[375px] 2xl:w-[420px] lg:mt-[76px] xl:mt-[96px] 2xl:mt-[106px] lg:-ml-10 xl:-ml-12` |
| Summary Card Inner Padding | `p-5 sm:p-6` | `md:p-6` | `lg:pl-14 lg:pr-5 lg:py-5 xl:pl-16 xl:pr-6 xl:py-6` |
| Card Meta + Buttons Box | `flex flex-wrap items-center gap-2` | stays single row (`Learn More` + `View Curriculum →`) | unchanged |
| Header / Nav (`NavbarNav.tsx`) | Hidden (`hidden`) | **See Blocker Note §2** (currently `hidden md:flex`) | Inline links (`flex`) |

---

## 2. Explicit Notes & Decision Gates (Do Not Guess)

1. **Copy discrepancy between current repo and reference image:**
   - Current `components/Hero.tsx` uses **`16-WEEK`** and **`Class 8–9`**, **`15 Girls/Batch • Doctor-Led`**.
   - Attached tablet reference shows **`12-WEEK`**, **`Classes 8–12`**, **`Dhaka • Female Doctor-Led`**.
   - **Rule for Flash worker:** **DO NOT change any text copy** in `components/Hero.tsx` during this layout task unless the user explicitly approves a separate copy-sync task (changing `16-WEEK` here would go out of sync with `NavbarNav.tsx`'s `"16-Week Journey"`).
2. **Navbar tablet drawer (`components/Navbar.tsx` + `components/NavbarNav.tsx`):**
   - The reference image shows a hamburger icon on tablet (`md:`) with inline links hidden. Currently `components/NavbarNav.tsx` has `hidden md:flex` and **no hamburger drawer exists** in the repo.
   - **Rule for Flash worker:** **DO NOT edit `Navbar.tsx` or `NavbarNav.tsx`** and **DO NOT build a drawer** as part of this hero layout plan. Report it as a follow-up item after completing the hero changes.
3. **Personal contact info rule:** Never introduce personal phone numbers or emails in any public UI copy.

---

## 3. Explicit Forbidden List

The Flash worker **MUST NOT**:
- Duplicate `<Hero>` markup into separate tablet/desktop DOM trees.
- Rename, delete, or move any file, export, component, or CSS class outside `components/Hero.tsx`.
- Edit `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `components/SnapSection.tsx`, `components/SectionStage.tsx`, `components/StaggerItem.tsx`, `components/Navbar.tsx`, `components/NavbarNav.tsx`, `components/ui/Pill.tsx`, or `components/ui/Button.tsx`.
- Replace `overflow-x-clip` on `SnapSection` with `overflow-hidden` or add `overflow-hidden` to any ancestor wrapping the floating pills.
- Install, upgrade, or remove any npm package.
- Change any animation physics (`floatSlow`, `floatPill`, `floatRect`, `floatPillRight`), `StaggerItem` `order`/`exitOrder`/`preset`, or `MotionConfig reducedMotion="user"`.
- Modify any copy/text strings (`16-WEEK`, `Class 8–9`, summary paragraph, meta line, CTA labels) — layout classes only.
- Introduce Tailwind v4-only classes or inline `style` attributes.

---

## 4. Micro-Tasks (Execute Strictly in Order)

### Task 1 — Update `SnapSection` & Outer Layout Classes in `components/Hero.tsx`

- **File:** `components/Hero.tsx`
- **Symbol:** `Hero`
- **Exact replacements:**
  1. `<SnapSection id="hero" ...>`:
     ```tsx
     className="bg-transparent pt-20 pb-12 sm:pt-24 sm:pb-16 md:min-h-[100svh] md:pt-[76px] md:pb-6 lg:min-h-0 lg:pt-[72px] lg:pb-8 xl:pt-20 xl:pb-10 overflow-x-clip"
     ```
  2. Outer flex container (`<div className="flex flex-col ...">`):
     ```tsx
     className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-9 lg:gap-4 xl:gap-6"
     ```
  3. Left Column wrapper (`<div className="w-full ...">`):
     ```tsx
     className="relative w-full lg:w-auto shrink-0 text-center lg:text-left z-20"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0` and zero errors.

### Task 2 — Convert `<h1>` to 3 Paired Lines on `<lg` and 6 Stacked Lines on `lg+`

- **File:** `components/Hero.tsx`
- **Symbol:** `Hero`
- **Exact replacement** for the `<h1>...</h1>` block:
  ```tsx
  <h1 className="mt-5 sm:mt-6 md:mt-6 lg:mt-5 xl:mt-6 font-serif font-bold tracking-[-0.02em] leading-[1.06] lg:leading-[1.03] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[46px] xl:text-[56px] 2xl:text-[62px]">
    <span className="block">
      <span className="text-[#1F1A24] lg:block">Learn </span>
      <span className="text-[#931248] lg:block">Health.</span>
    </span>
    <span className="block">
      <span className="text-[#1F1A24] lg:block">Build </span>
      <span className="text-[#931248] lg:block">Confidence.</span>
    </span>
    <span className="block">
      <span className="text-[#1F1A24] lg:block">Inspire </span>
      <span className="inline-flex items-center text-[#931248]">
        Change.
        <HeadlineSparkleIcon />
      </span>
    </span>
  </h1>
  ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`. Visually confirm at `768×1024` that `<h1>` renders as exactly **3 centered lines** (`Learn Health.` / `Build Confidence.` / `Inspire Change.`), and at `1280×800` as **6 left-aligned lines**.

### Task 3 — Apply Tablet Width, Z-Index Layer Flip, and Floating Pill Anchors

- **File:** `components/Hero.tsx`
- **Symbol:** `Hero`
- **Exact replacements:**
  1. Photo `StaggerItem` (`order={2}`):
     ```tsx
     className="relative z-20 md:z-10 lg:z-20 w-full max-w-[420px] sm:max-w-[460px] md:max-w-none md:w-[496px] lg:w-[400px] xl:w-[500px] 2xl:w-[580px] shrink-0"
     ```
  2. Left Floating Pill wrapper (`Doctor-Led`):
     ```tsx
     className="absolute -left-2 sm:-left-9 md:-left-[52px] lg:-left-11 xl:-left-12 top-[17%] z-30"
     ```
  3. Right Floating Pill wrapper (`Class 8–9`):
     ```tsx
     className="absolute -right-2 sm:-right-8 md:-right-[52px] lg:-right-10 xl:-right-11 top-[17%] z-30"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`. Visually confirm at `768×1024` that both floating pills overhang the left/right edges of the illustration frame without clipping past the viewport edge (`document.documentElement.scrollWidth <= window.innerWidth`).

### Task 4 — Dock & Overlap Summary Card Under Illustration on Tablet (`md:`)

- **File:** `components/Hero.tsx`
- **Symbol:** `Hero`
- **Exact replacements:**
  1. Summary Card `StaggerItem` (`order={3}`):
     ```tsx
     className="relative z-10 md:z-20 lg:z-10 w-full max-w-[440px] md:max-w-none md:w-[536px] lg:w-[300px] xl:w-[375px] 2xl:w-[420px] mt-5 md:-mt-8 lg:mt-[76px] xl:mt-[96px] 2xl:mt-[106px] lg:-ml-10 xl:-ml-12 shrink-0"
     ```
  2. Summary Card inner surface `<div>`:
     ```tsx
     className="bg-white/92 backdrop-blur-md rounded-[22px] border border-[#EED8E2] shadow-[0_18px_46px_-12px_rgba(147,18,72,0.10)] p-5 sm:p-6 md:p-6 lg:pl-14 lg:pr-5 lg:py-5 xl:pl-16 xl:pr-6 xl:py-6"
     ```
- **Verification check:** Run `npx tsc --noEmit` — must exit with code `0`. Visually confirm at `768×1024`:
  - Card overlaps **in front of** the bottom edge of the illustration frame and pink blob.
  - Card extends slightly wider (`20px` per side) than the illustration frame.
  - At `1280×800`, card remains tucked **behind** the right edge of the illustration frame.

### Task 5 — Full Automated & Multi-Viewport Verification

1. Run static checks:
   ```powershell
   npx tsc --noEmit; npm run lint
   ```
   Confirm zero TypeScript errors and zero new lint errors in `components/Hero.tsx`.
2. Inspect rendered hero at **3 exact viewports**:
   - **`768×1024` (portrait tablet):**
     - Entire hero fits inside `1024px` height (bottom of summary card + bottom padding visible with zero scroll needed).
     - `<h1>` renders on exactly 3 centered lines.
     - `Doctor-Led` and `Class 8–9` floating chips are fully visible inside the viewport (`left >= 0` and `right <= 768`).
     - Zero horizontal overflow (`document.documentElement.scrollWidth === 768`).
   - **`834×1194` (iPad Air / Pro 11" portrait):**
     - Centered vertically inside viewport with balanced top/bottom breathing room and zero clipping.
   - **`1280×800` (desktop):**
     - Single-row 3-part composition preserved identically (`Learn` / `Health.` / `Build` / `Confidence.` / `Inspire` / `Change.` left-aligned, photo overlapping in front of right summary card).
     - Zero horizontal overflow.

---

## 5. Handoff Prompt for Flash Worker

```text
Execute docs/plans/hope-hero-tablet-plan.md mechanically and ONLY touch components/Hero.tsx.

Rules:
1. Follow Tasks 1 through 5 strictly in order, copying every Tailwind class string verbatim.
2. Do NOT edit copy text (leave "16-WEEK" and "Class 8–9" unchanged), do NOT edit Navbar/NavbarNav, do NOT add packages, and do NOT duplicate DOM nodes.
3. Run the verification check after each task.
4. If any class fails to match, TypeScript fails, or a visual check violates the bounds in §1.1 (e.g., vertical height > 1024px at 768×1024, chip clipped, or desktop layout regresses), STOP immediately and report the exact blocker (viewport, measured value, and offending element) instead of guessing or inventing alternative classes.
```
