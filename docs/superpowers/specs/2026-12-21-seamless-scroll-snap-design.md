# Seamless Scroll-Snap & Ambient Background Design

**Date:** 2026-12-21
**Status:** Draft — awaiting approval

## Intent & Why
Make the homepage feel like a calm, cohesive guided presentation on laptops and desktops: each section fills a full viewport height, one scroll snaps cleanly to the next, outgoing content fades out while incoming content reveals smoothly, and the background transitions seamlessly with no visible seam between sections — all while fitting comfortably on smaller laptop displays without cropping and staying as lightweight as possible.

## Goals
- Full-viewport (`100dvh`) scroll-snap sections on horizontal/desktop displays (`>= 1024px`).
- Standard flowing scroll with no snap on mobile/tablet (`< 1024px`).
- Smooth scroll-linked content exit and enter animations (GPU-composited `opacity` and subtle `transform` only).
- One seamless, shared ambient background layer that smoothly transitions its tint/glow between sections with zero horizontal seams.
- Clean fit on both smaller laptop screens (e.g. `1280×720`, `1366×768`, `1024×640`) and larger desktop displays (`1440×900`, `1920×1080`) without cropping.
- Easy to extend for future homepage sections (`Programme`, `Safeguarding`, `Fees`, `Enroll`) by registering a section id + background preset.
- Respect `prefers-reduced-motion` and keep `app/page.tsx` as a Server Component.

## Non-Goals
- No new animation or scroll libraries (use existing `motion/react` + Tailwind + CSS).
- No wheel/keyboard hijacking or custom JS scroll physics engine.
- No visual redesign of Hero or Curriculum copy, cards, or Navbar layout.
- No removal of `framer-motion` from `package.json` in this change (can be done separately if desired).

## Anti-Goals
- Do **not** clip content with `height: 100vh; overflow: hidden` on short laptop screens.
- Do **not** fade out readable content on mobile while scrolling through tall stacked sections.
- Do **not** animate CSS properties that trigger layout/repaint (e.g., `background-image` gradient string interpolation on every frame — cross-fade layered GPU-accelerated `opacity` instead).

## Constraints
- Next.js App Router (TypeScript), Tailwind CSS, Motion (`motion/react`).
- Pages remain Server Components; `"use client"` pushed to the smallest leaf components.
- Fixed `Navbar` is `h-14` (`56px`); every section must clear it cleanly with top padding.

## Approaches Considered
1. **Native scroll-snap + scroll-linked fade/background morph (Chosen)**
   - Keeps native browser scrolling, scrollbar, trackpad inertia, and `#anchor` links.
   - Uses a single fixed ambient backdrop behind transparent sections so seams are impossible.
   - Uses lightweight `motion/react` `useScroll` + `useTransform` on desktop (`>= 1024px`) for outgoing/incoming content choreography.
   - *Trade-off:* Transition timing follows the user's real scroll/snap curve rather than a locked slide-deck timeline.
2. **Locked viewport slide-deck (wheel/key intercept)**
   - Disables native scrolling and cross-fades sections in place on each wheel/key event.
   - *Trade-off:* More dramatic control, but heavier to maintain, breaks native anchor/scrollbar ergonomics, and feels brittle on sensitive laptop trackpads.

The user chose **Option 1** for lightness, native reliability, and calm scroll feel.

## Proposed Design

### 1. Seamless Shared Ambient Backdrop (`components/HomepageBackdrop.tsx`, `"use client"`)
- A single `fixed inset-0 -z-10 pointer-events-none overflow-hidden` layer rendered inside `<main className="snap-page relative">`.
- Each homepage section is defined in a tiny config array (`SECTION_THEMES`) mapping section `id` to its soft radial gradient/glow layer (e.g. `hero`, `journey`, extensible for future sections).
- Instead of painting opaque gradients on each `<section>`, sections become `bg-transparent`.
- Each theme's gradient sits on its own stacked layer and cross-fades via GPU-accelerated `opacity` driven by scroll position (or active section intersection), guaranteeing zero seams during and after scroll.
- A single subtle ambient glow orb drifts gently (`transform` only) between positions per section.

### 2. Reusable Section & Scroll-Transition Wrapper (`components/SnapSection.tsx` + `components/SectionReveal.tsx`)
- `SnapSection` remains a lightweight Server Component that applies:
  - `id`, `snap-section` (`scroll-snap-align: start; scroll-snap-stop: always; min-height: 100dvh` on `lg+`, normal flow on mobile/tablet).
  - Top/bottom responsive navbar-safe padding (`pt-20 pb-12 lg:pt-[72px] lg:pb-6 xl:pt-20 xl:pb-8`).
- A tiny `"use client"` leaf component `SectionReveal` wraps the inner container of each section:
  - **Desktop/laptop (`>= 1024px`, motion allowed):** tracks its own section scroll progress via `useScroll({ target, offset: ["start end", "end start"] })` and maps it to `opacity` (`0 → 1 → 1 → 0`) and subtle `y` shift (`28px → 0 → 0 → -24px`) so outgoing content smoothly dissolves and incoming content rises into place on every scroll.
  - **Mobile/tablet (`< 1024px`) or `prefers-reduced-motion: reduce`:** renders statically at full opacity with no exit fade so tall stacked mobile sections stay fully readable.

### 3. Responsive Fit for Smaller Laptops & Large Desktops
- Verify and fine-tune `Hero.tsx` and `Curriculum.tsx` / `CurriculumCard.tsx` so sections keep transparent backgrounds (showing the shared backdrop seamlessly), clear the `56px` navbar, and fit comfortably within `~640px–720px` laptop viewport heights without cropping, while scaling up with balanced whitespace on `1440px+` and `1920×1080` displays.
- Use `clamp()` / height-safe Tailwind breakpoints (`lg:`, `xl:`, `2xl:`) rather than fixed pixel heights or `overflow-hidden`.
- Add a clean CSS rule for `scroll-snap-type: y proximity` on ultra-short viewports (`max-height: 560px`) so no content is ever trapped.

### 4. Extending to Future Sections
Adding any future homepage section requires only two steps:
1. Add its `{ id, gradientClass }` entry to `SECTION_THEMES` in `HomepageBackdrop.tsx`.
2. Render the new section wrapped in `<SnapSection id="...">` with transparent background.

## Left to the Builder
- Exact scroll-progress opacity/offset keyframes (e.g., fade windows so the active snapped section is always at `opacity: 1`).
- Exact ambient glow colors/positions matching Hero's `#FBE4EE / #FDF3F7 / #FFF9FB` and Curriculum's `#FFF0F5 / #FDF3F7 / #FFF9FB`.
- Whether to share `SECTION_THEMES` in a small `lib/homepageSections.ts` or keep it inline in `HomepageBackdrop.tsx` while there are only 2 sections.
