# Navbar Active Indicator Design Doc

**Intent and Why:**
Users need clear visual feedback on which section of the homepage they are currently viewing as they scroll or navigate between sections (`Programme`, `12-Week Journey`, `Safeguarding`, `Fees & Seats`). An active indicator bar positioned directly under the active navbar nav option text provides this orientation smoothly.

**Goals:**
- Display a straight line indicator under the currently active navigation link in the desktop navbar.
- The indicator line width should be approximately half the length of the nav option text (`w-1/2` or `w-6/10` centered under the text).
- Smoothly transition/slide between nav options when active section changes, without disappearing or jarring jumps.
- Integrate seamlessly with `SectionStage` (`useStage()`) active section tracking.

**Non-Goals:**
- Mobile hamburger menu active indicators (since mobile uses standard scrolling).

**Approach (Approach 1: Framer Motion `layoutId`):**
- Wrap active indicator with `motion.div` using `layoutId="navbar-active-indicator"` so Framer Motion animates the smooth glide between tabs automatically.
- Detect active section using `useStage()` or fallback to pathname/hash/intersection observer.

**Constraints:**
- Must maintain Tailwind styling and design system burgundy/rose accent color (`#8E1245`).
