<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project Rules (12-Week Fertility Literacy Program)

- Stack: Next.js (App Router, TypeScript), Tailwind CSS, Motion (`motion/react`).
- Context Hygiene: Always query Graphify to locate symbols/files before reading full files. Never scan entire directories.
- Architecture: Keep pages as Server Components. Push `"use client"` to the smallest leaf component that needs browser state or Motion animations.
- Styling: Use Tailwind utility classes only. Prefer CSS transitions for simple hover states; use Motion only for choreography, scroll reveals, or layout animations.
- Accessibility: Always respect `prefers-reduced-motion` and keep semantic HTML (`<nav>`, `<header>`, `<main>`).
- While creating any component/functions, use proper commenting in বাংলা to make the code easier to understand while manually editing.
