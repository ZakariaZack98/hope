# Graph Report - hope  (2026-12-25)

## Corpus Check
- 83 files · ~77,731 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .avif 9, (none) 2, .ini 1)

## Summary
- 730 nodes · 1176 edges · 43 communities (36 shown, 7 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c13d2a12`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Dependencies & Loading Screen
- App Layout, Navbar & API
- Safeguarding.tsx
- Programme.tsx
- TypeScript Configuration
- Pill
- Curriculum
- Orientation
- react
- Hero.tsx
- 1. Required Reasoning & Calculations (Show Your Work First)
- about/page.tsx
- curriculum/page.tsx
- 1. Required Reasoning & Calculations (Show Your Work First)
- 1. Required Reasoning & Calculations (Show Your Work First)
- Seamless Scroll-Snap & Ambient Background Design
- 1. Pre-Execution Reasoning & Calculations
- HOPE by AFF: Full Curriculum
- service.ts
- Button
- StaggerItem.tsx
- HomepageBackdrop.tsx
- 1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)
- 1.1 Viewport Budget Math (`768×1024` and `834×1194`)
- HOPE by AFF: Programme Policy, Safeguarding & Governance
- 1.1 Viewport Budget Math (`768×1024` and `834×1194`)
- StaggerItem
- AGENTS.md
- hope-orientation-mobile/progress.md
- hope-orientation-tablet/progress.md
- 1. Pre-Execution Reasoning & Calculations
- react
- app/page.tsx
- 1. Pre-Execution Reasoning & Calculations
- HOPE Fees & Seats — Smartphone (`base` / `< 768px`) Implementation Plan
- HOPE Fees & Seats — Tablet (`md`) Implementation Plan
- 1. Pre-Execution Reasoning & Calculations
- Pill.tsx
- Fees & Seats Section Implementation Plan
- indexes.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 34 edges
2. `Button()` - 27 edges
3. `next` - 24 edges
4. `Curriculum()` - 23 edges
5. `Pill()` - 23 edges
6. `StaggerItem()` - 19 edges
7. `Orientation()` - 18 edges
8. `SnapSection()` - 16 edges
9. `compilerOptions` - 16 edges
10. `Hero()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Task 1 — Update `components/CurriculumCard.tsx` for Mobile + Tablet Horizontal Card (Single DOM)` --references--> `CurriculumCard()`  [INFERRED]
  docs/plans/hope-curriculum-mobile-plan.md → components/CurriculumCard.tsx
- `1.3 Layer & Stacking Contract (`z-index` Table)` --references--> `CurriculumCard()`  [INFERRED]
  docs/plans/hope-curriculum-tablet-plan.md → components/CurriculumCard.tsx
- `Task 1 — Update `components/CurriculumCard.tsx` for Horizontal Tablet (`md:`) Layout (Single DOM)` --references--> `CurriculumCard()`  [INFERRED]
  docs/plans/hope-curriculum-tablet-plan.md → components/CurriculumCard.tsx
- `1.3 Layer & Stacking Contract (`z-index` Table)` --references--> `CurriculumCard()`  [INFERRED]
  docs/superpowers/plans/hope-curriculum-tablet-plan.md → components/CurriculumCard.tsx
- `Task 1 — Update `components/CurriculumCard.tsx` for Horizontal Tablet (`md:`) Layout (Single DOM)` --references--> `CurriculumCard()`  [INFERRED]
  docs/superpowers/plans/hope-curriculum-tablet-plan.md → components/CurriculumCard.tsx

## Import Cycles
- 2-file cycle: `lib/enrollments/inMemoryRepository.ts -> lib/enrollments/repository.ts -> lib/enrollments/inMemoryRepository.ts`

## Communities (43 total, 7 thin omitted)

### Community 0 - "Dependencies & Loading Screen"
Cohesion: 0.08
Nodes (33): dependencies, framer-motion@^15.0.3, motion@^15.0.3, next@^16.5.3, react@^19.3.1, react-dom@^19.3.1, zod@^4.6.7, devDependencies (+25 more)

### Community 1 - "App Layout, Navbar & API"
Cohesion: 0.11
Nodes (16): jakarta, metadata, playfair, RootLayout(), Navbar(), NAV_ITEMS, NavbarNav(), NavItem (+8 more)

### Community 2 - "Safeguarding.tsx"
Cohesion: 0.13
Nodes (22): ANIMATION_CONFIGS, ArrowRightIcon(), FivePointStar(), FourPointSparkle(), HeartHandsEmblem(), LEFT_PILLARS, ORDER_CLASSES, PillarData (+14 more)

### Community 3 - "Programme.tsx"
Cohesion: 0.06
Nodes (35): Programme(), 1.1 Explicit User Requirement — No Side Lines or Dots on Mobile, 1.2 Viewport Budget Math (`390×844`, `360×800`, and `430×932`), 1.3 Typography Scale & Line-Break Audit at `390px`, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `sm` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess) (+27 more)

### Community 4 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "Pill"
Cohesion: 0.28
Nodes (11): FeesAndSeats(), SPONSORED_FEATURES, STANDARD_FEATURES, PricingCard(), PricingCardProps, PricingFeature, Pill(), Review Focus (+3 more)

### Community 6 - "Curriculum"
Cohesion: 0.10
Nodes (25): ArrowRightIcon(), BookStethoscopeIcon(), bottomReveal, Curriculum(), GraduationCapIcon(), MedicalKitIcon(), textReveal, 4. Micro-Tasks (Execute Strictly in Order) (+17 more)

### Community 7 - "Orientation"
Cohesion: 0.05
Nodes (46): Footer(), GlowingHopeLogo(), PROGRAMME_LINKS, SAFETY_LINKS, SOCIAL_LINKS, WarningIcon(), ArrowRightIcon(), DoctorProfile (+38 more)

### Community 8 - "react"
Cohesion: 0.17
Nodes (13): metadata, PolicyPage(), renderPillarIcon(), CAMP_RULES, CampRules, HelplineItem, HELPLINES, POLICY_SECTIONS (+5 more)

### Community 9 - "Hero.tsx"
Cohesion: 0.17
Nodes (17): ArrowRightIcon(), BadgeSparkleIcon(), floatPill, floatPillRight, floatRect, floatSlow, HeadlineSparkleIcon(), Hero() (+9 more)

### Community 13 - "1. Required Reasoning & Calculations (Show Your Work First)"
Cohesion: 0.08
Nodes (24): 1.1 Content-to-Card Fidelity & Legal Boundary Audit, 1.2 Asset & Image Integration Contract, 1.3 Child Safeguarding Helpline & Badge Highlight Math, 1.4 Allowed vs. Prohibited Camp Task Layout (Section 4), 1.5 Layer & Stacking Contract (`z-index` Table), 1.6 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Required Reasoning & Calculations (Show Your Work First), 2.1 `components/policy/policyData.ts` Exports (+16 more)

### Community 14 - "about/page.tsx"
Cohesion: 0.12
Nodes (21): AboutPage(), goalIcons, metadata, metricIcons, CAMP_AND_CERTIFICATION_POINTS, CurriculumModule, GYNAECOLOGIST_SUPPORT_POINTS, HelplineItem (+13 more)

### Community 15 - "curriculum/page.tsx"
Cohesion: 0.13
Nodes (20): CurriculumPage(), metadata, renderIcon(), CAMP_POINTS, CERTIFICATION_REQUIREMENTS, CertificationRequirement, CLASSES, HelplineItem (+12 more)

### Community 16 - "1. Required Reasoning & Calculations (Show Your Work First)"
Cohesion: 0.09
Nodes (22): 12-Class `<ol>` Grid Width Budget (Longest label: `"Metabolic Health & Cancer Awareness"`, 35 chars), 1.1 Content-to-Card Fidelity & Omission Audit, 1.2 Asset & Image Integration Contract, 1.3 12-Class Grid & Timing Strip Math, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg` / `xl`), 1. Required Reasoning & Calculations (Show Your Work First), 2.1 `components/about/aboutData.ts` Exports (+14 more)

### Community 17 - "1. Required Reasoning & Calculations (Show Your Work First)"
Cohesion: 0.09
Nodes (21): 1.1 Content-to-Card Fidelity & Safety Audit, 1.2 45-Minute Timeline Bar Math (`5m / 20m / 10m / 7m / 3m`), 1.3 12-Class & 4-Practical Grid Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Required Reasoning & Calculations (Show Your Work First), 2.1 `components/curriculum/curriculumData.ts` Exports, 2.2 `components/curriculum/CurriculumReveal.tsx` Contract (+13 more)

### Community 18 - "Seamless Scroll-Snap & Ambient Background Design"
Cohesion: 0.14
Nodes (13): 1. Seamless Shared Ambient Backdrop (`components/HomepageBackdrop.tsx`, `"use client"`), 2. Reusable Section & Scroll-Transition Wrapper (`components/SnapSection.tsx` + `components/SectionReveal.tsx`), 3. Responsive Fit for Smaller Laptops & Large Desktops, 4. Extending to Future Sections, Anti-Goals, Approaches Considered, Constraints, Goals (+5 more)

### Community 19 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.25
Nodes (8): 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Card Anatomy, Illustration Scaling & CTA Fit at `375px` / `390px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Table at `390×844` (`100svh = 844px`), Multi-Phone Viewport Check

### Community 20 - "HOPE by AFF: Full Curriculum"
Cohesion: 0.15
Nodes (12): 12 Online Theory Classes, 4 Offline Practical Trainings, Compulsory Medical Camp Volunteering, Health Ambassador Certification & Support, HOPE by AFF: Full Curriculum, How Each 45-Minute Online Class Runs, Practical 1: Basic First Aid, Practical 2: CPR and Emergency Response (+4 more)

### Community 21 - "service.ts"
Cohesion: 0.06
Nodes (40): GET(), GET(), RouteContext, POST(), RouteContext, POST(), getInMemoryEnrollmentRepository(), InMemoryEnrollmentRepository (+32 more)

### Community 22 - "Button"
Cohesion: 0.06
Nodes (46): ConsentPage(), ConsentPageProps, EnrollPage(), EnrollmentConfirmation(), EnrollmentConfirmationProps, EnrollmentForm(), clearFieldError(), handleDobValueChange() (+38 more)

### Community 23 - "StaggerItem.tsx"
Cohesion: 0.12
Nodes (12): JOURNEY_PARTS, JourneyPart, SparkleIcon(), SectionActiveContext, SnapSectionProps, useSectionActive(), EASE_ENTER, EASE_EXIT (+4 more)

### Community 24 - "HomepageBackdrop.tsx"
Cohesion: 0.11
Nodes (16): BlobState, HomepageBackdrop(), HomepageBackdropProps, SECTION_THEMES, SectionTheme, 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit, 1.3 Layer & Stacking Contract (`z-index` Table) (+8 more)

### Community 25 - "1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)"
Cohesion: 0.17
Nodes (11): 1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`), 1.2 Typography Scale & Line-Break Audit at `390px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 5. Handoff Prompt for Flash Worker, Budget Table at `390×844` (`100svh = 844px`) (+3 more)

### Community 26 - "1.1 Viewport Budget Math (`768×1024` and `834×1194`)"
Cohesion: 0.17
Nodes (11): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit at `768px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 5. Handoff Prompt for Flash Worker, Budget Check at `834×1194` (iPad Air / Pro 11" portrait) (+3 more)

### Community 27 - "HOPE by AFF: Programme Policy, Safeguarding & Governance"
Cohesion: 0.25
Nodes (7): 1. Enrolment, Consent & Eligibility, 2. Role Scope & Certificate Boundaries, 3. Child Safeguarding & Online Conduct, 4. Practical Training & Medical Camp Safety Rules, 5. Privacy, Data Protection & Consultation Terms, 6. Pre-Launch Confirmations & Governance Notes, HOPE by AFF: Programme Policy, Safeguarding & Governance

### Community 28 - "1.1 Viewport Budget Math (`768×1024` and `834×1194`)"
Cohesion: 0.17
Nodes (11): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit at `768px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 5. Handoff Prompt for Flash Worker, Budget Check at `834×1194` (iPad Air / Pro 11" portrait) (+3 more)

### Community 29 - "StaggerItem"
Cohesion: 0.32
Nodes (7): CurriculumCard(), CurriculumCardProps, THEME_STYLES, StaggerItem(), 3. Explicit Forbidden List, 3. Explicit Forbidden List, 3. Explicit Forbidden List

### Community 30 - "AGENTS.md"
Cohesion: 0.50
Nodes (3): Next.js upgrade reminders, Project Rules (12-Week Fertility Literacy Program), This is NOT the Next.js you know

### Community 33 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.15
Nodes (12): 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`), 1.2 2×2 Grid, Title Width & Badge Overhang Contract at `768px`, 1.3 Copy & Illustration Integrity Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Forbidden List, 4. Worker Handoff Block (+4 more)

### Community 34 - "react"
Cohesion: 0.23
Nodes (10): FaqHandbookPage(), GENERAL_FAQS, HANDBOOK_CHECKLIST, metadata, QUICK_FACTS, SAFETY_FAQS, FaqAccordion(), FaqAccordionProps (+2 more)

### Community 35 - "app/page.tsx"
Cohesion: 0.22
Nodes (8): Home(), HOMEPAGE_SECTIONS, SectionStage(), SectionStageProps, StageContext, StageContextValue, StagePhase, Navbar Active Indicator Design Doc

### Community 36 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.18
Nodes (10): 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Vertical Connector Rail & Node Alignment (`block md:hidden`), 1.3 Card Component Anatomy & Overhanging Badge Contract at `390px`, 1.4 Layer & Stacking Contract (`z-index` Table), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Forbidden List, 4. Worker Handoff Block, Budget Table at `390×844` (`100svh = 844px`) (+2 more)

### Community 37 - "HOPE Fees & Seats — Smartphone (`base` / `< 768px`) Implementation Plan"
Cohesion: 0.22
Nodes (8): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Worker Handoff Block, HOPE Fees & Seats — Smartphone (`base` / `< 768px`) Implementation Plan, Task 1 — Compact Mobile `flex-row` Card Anatomy in `components/PricingCard.tsx`, Task 2 — Tighten Mobile Section Padding, Header & Assistance Banner in `components/FeesAndSeats.tsx`, Task 3 — Full Automated & Multi-Viewport Verification

### Community 38 - "HOPE Fees & Seats — Tablet (`md`) Implementation Plan"
Cohesion: 0.22
Nodes (8): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Worker Handoff Block, HOPE Fees & Seats — Tablet (`md`) Implementation Plan, Task 1 — Update `components/PricingCard.tsx` (`tabular-nums`, Tight `md:` Rhythm, `48px` CTA & Fix `lg:p-4.5`), Task 2 — Update Section Padding, Header & Grid Classes in `components/FeesAndSeats.tsx`, Task 3 — Full Automated & Multi-Viewport Verification

### Community 39 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.25
Nodes (8): 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`), 1.2 Card Anatomy, Illustration Balance & CTA Audit at `768px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Check at `834×1194` (iPad Air / Pro 11" portrait), Budget Table at `768×1024` (`100svh = 1024px`)

### Community 40 - "Pill.tsx"
Cohesion: 0.33
Nodes (5): PillProps, PillSize, PillVariant, SIZE_CLASSES, VARIANT_CLASSES

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `Safeguarding.tsx`, `app/page.tsx`, `Pill`, `Curriculum`, `Orientation`, `react`, `Hero.tsx`, `Pill.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `Button`, `StaggerItem.tsx`, `HomepageBackdrop.tsx`, `StaggerItem`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `Task 3: Create `app/about/page.tsx`` and `Task 1: PricingCard Component`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Dependencies & Loading Screen` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `App Layout, Navbar & API`, `react`, `Pill`, `Curriculum`, `react`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `1. Required Reasoning & Calculations (Show Your Work First)`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Are the 12 inferred relationships involving `Curriculum()` (e.g. with `1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)` and `Task 2 — Update Section Padding, Header & Grid Classes in `components/Curriculum.tsx``) actually correct?**
  _`Curriculum()` has 12 INFERRED edges - model-reasoned connections that need verification._
- **Should `App Layout, Navbar & API` be split into smaller, more focused modules?**
  _Cohesion score 0.11 - nodes in this community are weakly interconnected._
- **Why does `next` connect `App Layout, Navbar & API` to `Dependencies & Loading Screen`, `react`, `Safeguarding.tsx`, `Pill`, `Orientation`, `react`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `service.ts`, `Button`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._