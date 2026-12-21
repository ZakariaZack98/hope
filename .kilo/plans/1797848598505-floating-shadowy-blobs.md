# Two Shadowy Floating Blobs Plan

## Context & Codebase Findings
- `app/page.tsx` is the only page route and renders three full-viewport sections (`hero`, `programme`, `journey`) inside `<SectionStage>`.
- `components/SectionStage.tsx` locks `<main>` to `h-[100dvh] overflow-hidden` on desktop (`>= 1024px`) and intercepts wheel/keyboard/anchor events to drive a 3-beat transition (`EXIT_MS = 400`, `GAP_MS = 300`, `ENTER_LOCK_MS = 500`). **Because `window.scrollY` does not change on desktop, a `useScroll()` / `scroll` listener would never fire there.**
- `components/HomepageBackdrop.tsx` already renders a fixed full-viewport ambient layer (`fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#FFF9FB]`) with:
  - `activeId` passed from `SectionStage` on desktop
  - an `IntersectionObserver` fallback (`observedId`) for native scrolling on mobile (`< 1024px`)
  - a `SECTION_THEMES` config array currently containing **one** centered ambient glow orb (`orbColorClass`, `orbTransformClass`)
- `motion/react` (`motion` `^15.0.3`) and Tailwind CSS `^3.4.19` are already installed.

## Design Decisions
1. **Extend `components/HomepageBackdrop.tsx` (replace the single orb):** Render two distinct blobs of different sizes inside the existing backdrop instead of adding a new overlay or extra scroll listeners. Replacing the single centered orb avoids muddy three-layer overlap and keeps the backdrop seam-free across all sections.
2. **Two-layer transform separation per blob:**
   - **Outer wrapper (scroll/section glide):** Reacts to `currentId` (`activeId ?? observedId`) with a slow CSS transform & color transition (`transition-[transform,background-color] duration-[1300ms] ease-in-out motion-reduce:transition-none`).
   - **Inner `<motion.div>` (continuous ambient float):** Runs an infinite, gentle drift (`x`, `y`, subtle `scale` breathing) via `motion/react` (`repeat: Infinity`, `repeatType: "mirror"`, `ease: "easeInOut"`). Because it sits inside the outer wrapper, the floating loop **never resets or jumps** when the user scrolls to another section.
   - **Why CSS transform on outer + `motion.div` on inner?** Respects `AGENTS.md` (use Motion for choreography/animation, CSS transitions for state transitions) and prevents CSS transitions from fighting Motion's keyframe loop.
3. **Ultra-soft shadowy edges + smooth color morphing:**
   - Standard CSS `radial-gradient()` colors do not smoothly transition across browsers. Instead, give each blob a solid `background-color` (which transitions smoothly!) clipped by a radial alpha mask (`[mask-image:radial-gradient(closest-side,black_0%,rgba(0,0,0,0.45)_42%,rgba(0,0,0,0.12)_72%,transparent_100%)]`) plus a soft `blur-2xl` / `blur-3xl` utility.
   - Result: zero hard clipped edges, subtle shadowy depth, smooth cross-section color morphing, and lower GPU cost than extreme blur radii alone.
4. **Two distinct sizes & organic shapes (responsive):**
   - **Primary blob (large):** `w-[min(680px,56vw)] h-[min(560px,62vh)]` (soft ellipse)
   - **Secondary blob (smaller):** `w-[min(420px,38vw)] h-[min(360px,40vh)]` (smaller counterweight ellipse)
   - Using `min(px, vw/vh)` keeps proportions balanced from 1024px laptops up to ultrawide desktops and mobile viewports without clipping or overwhelming cards.
5. **Reduced motion & SSR safety:**
   - Read `useReducedMotion()` from `motion/react`. When enabled, render static inner wrappers (no infinite float) and keep `motion-reduce:transition-none` on the outer glide wrappers.
   - Keep initial `currentId` deterministic (`activeId ?? SECTION_THEMES[0].id`) so SSR and initial hydration match.
   - Start both blobs at `opacity-100` (very faint via background alpha, ~20–30%) so they are subtly visible from first paint without jarring pop-in.
6. **Note on transition timing:** `SectionStage` currently updates `activeId` when Beat 2 (`gap`) starts (~400ms after wheel input). Updating the blobs on `activeId` keeps them synchronized with the existing background gradient crossfade and the empty breathing beat. If earlier motion is desired later, `SectionStage` can expose `targetId` at Beat 1 (`exit`) as an optional follow-up.

## Blob Configuration & Per-Section Choreography

Replace `orbColorClass` / `orbTransformClass` on `SectionTheme` with a typed `blobs: [BlobState, BlobState]` tuple (or `primaryBlob` / `secondaryBlob`):

| Section (`id`) | Primary Blob (Large) — Position & Color | Secondary Blob (Small) — Position & Color |
|---|---|---|
| `hero` | Upper-right behind hero photo area: `translate(24vw, -16vh) scale(1.02)`, soft dusty rose shadow `bg-[#DFA8C0]/30` | Lower-left framing headline: `translate(-30vw, 22vh) scale(0.96)`, faint warm plum shadow `bg-[#C991B0]/24` |
| `programme` | Lower-left beneath card 1: `translate(-24vw, 20vh) scale(1.08)`, soft rose-berry shadow `bg-[#DBA3BC]/28` | Upper-right above card 3: `translate(28vw, -22vh) scale(1.04)`, faint blush-mauve shadow `bg-[#CC96B5]/24` |
| `journey` | Upper-left behind Phase 01: `translate(-26vw, -20vh) scale(1.00)`, soft mauve-plum shadow `bg-[#CFA0BF]/28` | Lower-right near certificate preview: `translate(24vw, 24vh) scale(1.10)`, faint dusty rose shadow `bg-[#D79AB8]/25` |

Inner continuous float parameters (prime/offset durations so the two blobs never move in lockstep):
- **Primary blob float:** `x: [-18, 22]`, `y: [-14, 18]`, `scale: [0.98, 1.04]`, `duration: 14`, `repeat: Infinity`, `repeatType: "mirror"`, `ease: "easeInOut"`
- **Secondary blob float:** `x: [16, -20]`, `y: [18, -12]`, `scale: [1.03, 0.96]`, `duration: 19`, `repeat: Infinity`, `repeatType: "mirror"`, `ease: "easeInOut"`

*(Both blobs are anchored at `top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2` via a static centering wrapper so viewport-relative `translate(*vw, *vh)` transforms move smoothly without conflicting with Tailwind's centering transform.)*

## Implementation Tasks
1. **Update `components/HomepageBackdrop.tsx`:**
   - Import `motion` and `useReducedMotion` from `"motion/react"`.
   - Define `BlobState` (`colorClass: string; transformClass: string`) and replace `orbColorClass` / `orbTransformClass` in `SectionTheme` with `primaryBlob: BlobState` and `secondaryBlob: BlobState` for `hero`, `programme`, and `journey` (using Tailwind utility classes only).
   - Add a small local helper component (or inline config array) for each blob using a 3-layer DOM structure:
     1. Static centering layer (`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`)
     2. Outer scroll-glide layer (`transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${blob.transformClass} will-change-transform`)
     3. Inner floating `<motion.div>` (omits `animate` when `prefersReducedMotion` is true) wrapping the soft-edged masked color element (`rounded-full blur-2xl transition-colors duration-[1200ms] ease-out motion-reduce:transition-none ${blob.colorClass} [mask-image:radial-gradient(closest-side,black_0%,rgba(0,0,0,0.45)_42%,rgba(0,0,0,0.12)_72%,transparent_100%)]`).
   - Keep `pointer-events-none`, `aria-hidden="true"`, and `-z-10` on the backdrop container so content interaction and semantics are unchanged.
   - Update the `IntersectionObserver` check in `HomepageBackdrop.tsx` only if needed (currently skips when `min-width: 1024px`; verify it still cleans up properly on resize).
2. **Keep `SectionStage.tsx`, `app/page.tsx`, and section components untouched** — no changes are required for the initial implementation.
3. **Optional future consideration (out of scope for now):**
   - If multi-page routes (e.g., `/curriculum`) are added later, extract the floating blobs into a shared layout backdrop component.
   - If you want the blobs to begin drifting immediately on Beat 1 (`exit`) instead of Beat 2 (`gap`), expose a `targetId` from `SectionStage.tsx` and pass it to `HomepageBackdrop`.

## Risks & Failure Modes
- **Transform collision:** Mixing `-translate-x-1/2 -translate-y-1/2` and dynamic `translate(vw, vh)` on the same element overrides centering. Keeping centering on the static parent wrapper avoids this completely.
- **Mask property support in Tailwind v3.4:** Arbitrary `[mask-image:radial-gradient(...)]` works in Tailwind v3; double-check compiled CSS in Safari/Chromium (WebKit prefix `-webkit-mask-image` may be needed for older Safari — add `[-webkit-mask-image:radial-gradient(...)]` alongside `[mask-image:...]`).
- **Hard-edge visibility / text contrast:** If opacity is too high (`> 0.35`), shadowy blobs can muddy card whites or reduce text contrast on section headings. Start faint (`0.24–0.30`) and tune visually only if barely imperceptible.
- **Resize across 1024px breakpoint:** Currently `HomepageBackdrop` checks `matchMedia("(min-width: 1024px)")` only on mount; on desktop -> mobile resize without reload, `observedId` stays on `hero`. Acceptable edge case for now, or attach a `change` listener if desired.
- **GPU paint/compositing overhead:** Large blurred moving layers can spike compositing cost on low-end laptops. Keep blur at `blur-2xl` (40px) rather than `blur-[120px]` and rely primarily on the radial mask gradient for softness; apply `will-change-transform` only on the moving layers.

## Validation Plan
1. Run `npm run build` to confirm TypeScript compilation and Tailwind v3 arbitrary class generation succeed with no warnings or errors.
2. Run `npm run lint` to confirm no lint issues.
3. Manually inspect in browser at:
   - Desktop (`1440x900` and `1920x1080`): confirm two differently sized, ultra-soft, faint shadowy blobs gently float continuously without resetting when switching `hero` → `programme` → `journey` via mouse wheel, arrow keys, and navbar links.
   - Laptop (`1280x720` and `1366x768`): confirm blobs remain subtle, soft-edged, and well-positioned behind content with no scrollbars or clipping.
   - Mobile (`390x844`): confirm blobs reposition smoothly as native scrolling crosses each section boundary.
   - Direct hash load (`/#programme`, `/#journey`): confirm blobs initialize in the matching section's positions.
   - Reduced motion (`prefers-reduced-motion: reduce` in DevTools): confirm blobs stay stationary and snap/rest calmly without continuous drift or long glide transitions.
4. Check DevTools Performance / Rendering tab briefly to verify smooth frame rate without layout thrashing.
