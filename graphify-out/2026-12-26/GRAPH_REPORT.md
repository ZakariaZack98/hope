# Graph Report - hope  (2026-12-26)

## Corpus Check
- 111 files · ~92,023 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .avif 9, (none) 2, .ini 1)

## Summary
- 901 nodes · 1600 edges · 54 communities (48 shown, 6 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `33e51cc5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Dependencies & Loading Screen
- App Layout, Navbar & API
- Safeguarding.tsx
- 1. Pre-Execution Reasoning & Calculations
- TypeScript Configuration
- PricingCard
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
- enrollments.ts
- HOPE by AFF: Full Curriculum
- service.ts
- StudentFormSections.tsx
- StaggerItem.tsx
- HomepageBackdrop.tsx
- 1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)
- 1.1 Viewport Budget Math (`768×1024` and `834×1194`)
- HOPE by AFF: Programme Policy, Safeguarding & Governance
- 1.1 Viewport Budget Math (`768×1024` and `834×1194`)
- CurriculumCard
- AGENTS.md
- hope-orientation-mobile/progress.md
- hope-orientation-tablet/progress.md
- 1. Pre-Execution Reasoning & Calculations
- react
- app/page.tsx
- 1. Pre-Execution Reasoning & Calculations
- HOPE Fees & Seats — Smartphone (`base` / `< 768px`) Implementation Plan
- HOPE Fees & Seats — Tablet (`md`) Implementation Plan
- types.ts
- Pill.tsx
- 4. MongoDB Collections & Data Model
- indexes.ts
- 4. MongoDB Collections & Data Model
- Pill
- react
- StaggerItem
- HOPE Programme — Tablet (`md`) Implementation Plan
- Button
- Programme
- 4. Micro-Tasks (Execute Strictly in Order)
- 4. Micro-Tasks (Execute Strictly in Order)
- 4. Micro-Tasks (Execute Strictly in Order)
- Button.tsx

## God Nodes (most connected - your core abstractions)
1. `next` - 39 edges
2. `react` - 39 edges
3. `Button()` - 33 edges
4. `Pill()` - 25 edges
5. `Curriculum()` - 23 edges
6. `rateLimit()` - 22 edges
7. `EnrollmentDocument` - 21 edges
8. `StaggerItem()` - 19 edges
9. `Orientation()` - 18 edges
10. `SnapSection()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Task 2 — Update Section Padding, Header & Grid Classes in `components/Curriculum.tsx`` --references--> `Curriculum()`  [INFERRED]
  docs/plans/hope-curriculum-mobile-plan.md → components/Curriculum.tsx
- `Task 3 — Make Vertical Colored Connector Rail Visible on Mobile & Tablet (`flex lg:hidden`)` --references--> `Curriculum()`  [INFERRED]
  docs/plans/hope-curriculum-mobile-plan.md → components/Curriculum.tsx
- `Task 4 — Compact Mobile Footer CTA & Hide PDF/Certificate Below `lg:`` --references--> `Curriculum()`  [INFERRED]
  docs/plans/hope-curriculum-mobile-plan.md → components/Curriculum.tsx
- `Task 2 — Update `SnapSection`, Header & Grid Classes in `components/Curriculum.tsx`` --references--> `Curriculum()`  [INFERRED]
  docs/plans/hope-curriculum-tablet-plan.md → components/Curriculum.tsx
- `Task 3 — Add Tablet Vertical Colored Dot-and-Arrow Connector Rail in `components/Curriculum.tsx`` --references--> `Curriculum()`  [INFERRED]
  docs/plans/hope-curriculum-tablet-plan.md → components/Curriculum.tsx

## Import Cycles
- 2-file cycle: `lib/enrollments/inMemoryRepository.ts -> lib/enrollments/repository.ts -> lib/enrollments/inMemoryRepository.ts`

## Communities (54 total, 6 thin omitted)

### Community 0 - "Dependencies & Loading Screen"
Cohesion: 0.07
Nodes (34): dependencies, framer-motion@^15.0.3, mongoose@^9.13.6, motion@^15.0.3, next@^16.5.3, react@^19.3.1, react-dom@^19.3.1, zod@^4.6.7 (+26 more)

### Community 1 - "App Layout, Navbar & API"
Cohesion: 0.13
Nodes (14): jakarta, metadata, playfair, RootLayout(), Navbar(), NAV_ITEMS, NavbarNav(), NavItem (+6 more)

### Community 2 - "Safeguarding.tsx"
Cohesion: 0.12
Nodes (23): ANIMATION_CONFIGS, ArrowRightIcon(), FivePointStar(), FourPointSparkle(), HeartHandsEmblem(), LEFT_PILLARS, ORDER_CLASSES, PillarData (+15 more)

### Community 3 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.15
Nodes (12): 1.1 Explicit User Requirement — No Side Lines or Dots on Mobile, 1.2 Viewport Budget Math (`390×844`, `360×800`, and `430×932`), 1.3 Typography Scale & Line-Break Audit at `390px`, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `sm` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List (+4 more)

### Community 4 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "PricingCard"
Cohesion: 0.29
Nodes (7): PricingCard(), Fees & Seats Section Implementation Plan, Global Constraints, Review Focus, Task 1: PricingCard Component, Task 2: FeesAndSeats Section Component, Task 3: Homepage Integration

### Community 6 - "Curriculum"
Cohesion: 0.29
Nodes (7): ArrowRightIcon(), BookStethoscopeIcon(), bottomReveal, Curriculum(), GraduationCapIcon(), MedicalKitIcon(), textReveal

### Community 7 - "Orientation"
Cohesion: 0.05
Nodes (46): Footer(), GlowingHopeLogo(), PROGRAMME_LINKS, SAFETY_LINKS, SOCIAL_LINKS, WarningIcon(), ArrowRightIcon(), DoctorProfile (+38 more)

### Community 8 - "react"
Cohesion: 0.17
Nodes (13): metadata, PolicyPage(), renderPillarIcon(), CAMP_RULES, CampRules, HelplineItem, HELPLINES, POLICY_SECTIONS (+5 more)

### Community 9 - "Hero.tsx"
Cohesion: 0.19
Nodes (14): ArrowRightIcon(), BadgeSparkleIcon(), floatPill, floatPillRight, floatRect, floatSlow, HeadlineSparkleIcon(), Hero() (+6 more)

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

### Community 19 - "enrollments.ts"
Cohesion: 0.06
Nodes (68): AdminEnrollmentsPage(), AdminIndexPage(), POST(), RouteContext, POST(), RouteContext, GET(), PATCH() (+60 more)

### Community 20 - "HOPE by AFF: Full Curriculum"
Cohesion: 0.15
Nodes (12): 12 Online Theory Classes, 4 Offline Practical Trainings, Compulsory Medical Camp Volunteering, Health Ambassador Certification & Support, HOPE by AFF: Full Curriculum, How Each 45-Minute Online Class Runs, Practical 1: Basic First Aid, Practical 2: CPR and Emergency Response (+4 more)

### Community 21 - "service.ts"
Cohesion: 0.10
Nodes (35): GET(), RouteContext, POST(), RouteContext, POST(), handleSubmit(), ConsentLinkNotifier, getConsentLinkNotifier() (+27 more)

### Community 22 - "StudentFormSections.tsx"
Cohesion: 0.16
Nodes (11): autoFormatDDMMYYYY(), bangladeshiDatePlaceholder, bangladeshiPhonePlaceholders, DatePickerInput(), DatePickerInputProps, FormFieldProps, FormSectionProps, fromIsoDate() (+3 more)

### Community 23 - "StaggerItem.tsx"
Cohesion: 0.13
Nodes (9): JOURNEY_PARTS, JourneyPart, SparkleIcon(), EASE_ENTER, EASE_EXIT, PRESET_STATES, StaggerItemProps, StaggerPreset (+1 more)

### Community 24 - "HomepageBackdrop.tsx"
Cohesion: 0.18
Nodes (10): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit, 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 5. Handoff Prompt for Flash Worker, Budget Check at `834×1194` (`100svh = 1194px`), Budget Table at `768×1024` (`100svh = 1024px`) (+2 more)

### Community 25 - "1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)"
Cohesion: 0.25
Nodes (8): 1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`), 1.2 Typography Scale & Line-Break Audit at `390px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Table at `390×844` (`100svh = 844px`), Horizontal Width & Top-Band Clearance Check at `390px` (and `360px`), Multi-Phone Viewport Check

### Community 26 - "1.1 Viewport Budget Math (`768×1024` and `834×1194`)"
Cohesion: 0.25
Nodes (8): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit at `768px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Check at `834×1194` (iPad Air / Pro 11" portrait), Budget Table at `768×1024` (`100svh = 1024px`), Horizontal Width & Bullet Line-Wrap Check at `768px`

### Community 27 - "HOPE by AFF: Programme Policy, Safeguarding & Governance"
Cohesion: 0.25
Nodes (7): 1. Enrolment, Consent & Eligibility, 2. Role Scope & Certificate Boundaries, 3. Child Safeguarding & Online Conduct, 4. Practical Training & Medical Camp Safety Rules, 5. Privacy, Data Protection & Consultation Terms, 6. Pre-Launch Confirmations & Governance Notes, HOPE by AFF: Programme Policy, Safeguarding & Governance

### Community 28 - "1.1 Viewport Budget Math (`768×1024` and `834×1194`)"
Cohesion: 0.25
Nodes (8): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit at `768px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Check at `834×1194` (iPad Air / Pro 11" portrait), Budget Table at `768×1024` (`100svh = 1024px`), Horizontal Width & Bullet Line-Wrap Check at `768px`

### Community 29 - "CurriculumCard"
Cohesion: 0.33
Nodes (5): CurriculumCard(), CurriculumCardProps, THEME_STYLES, Task 1 — Update `components/CurriculumCard.tsx` for Mobile + Tablet Horizontal Card (Single DOM), Task 1 — Update `components/CurriculumCard.tsx` for Horizontal Tablet (`md:`) Layout (Single DOM)

### Community 30 - "AGENTS.md"
Cohesion: 0.50
Nodes (3): Next.js upgrade reminders, Project Rules (12-Week Fertility Literacy Program), This is NOT the Next.js you know

### Community 33 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.15
Nodes (12): 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`), 1.2 2×2 Grid, Title Width & Badge Overhang Contract at `768px`, 1.3 Copy & Illustration Integrity Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Forbidden List, 4. Worker Handoff Block (+4 more)

### Community 34 - "react"
Cohesion: 0.24
Nodes (9): FaqHandbookPage(), GENERAL_FAQS, HANDBOOK_CHECKLIST, metadata, QUICK_FACTS, SAFETY_FAQS, FaqAccordion(), FaqAccordionProps (+1 more)

### Community 35 - "app/page.tsx"
Cohesion: 0.16
Nodes (13): Home(), HOMEPAGE_SECTIONS, BlobState, HomepageBackdrop(), HomepageBackdropProps, SECTION_THEMES, SectionTheme, SectionStage() (+5 more)

### Community 36 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.18
Nodes (10): 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Vertical Connector Rail & Node Alignment (`block md:hidden`), 1.3 Card Component Anatomy & Overhanging Badge Contract at `390px`, 1.4 Layer & Stacking Contract (`z-index` Table), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Forbidden List, 4. Worker Handoff Block, Budget Table at `390×844` (`100svh = 844px`) (+2 more)

### Community 37 - "HOPE Fees & Seats — Smartphone (`base` / `< 768px`) Implementation Plan"
Cohesion: 0.12
Nodes (16): 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Card Anatomy, Illustration Scaling & CTA Fit at `375px` / `390px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List (+8 more)

### Community 38 - "HOPE Fees & Seats — Tablet (`md`) Implementation Plan"
Cohesion: 0.12
Nodes (16): 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`), 1.2 Card Anatomy, Illustration Balance & CTA Audit at `768px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List (+8 more)

### Community 39 - "types.ts"
Cohesion: 0.06
Nodes (36): AdminEnrollmentsClient(), handleApprove(), handleDeactivate(), handleStatusUpdate(), openDetail(), CONSENT_LABELS, fmtDate(), STATUS_BADGE (+28 more)

### Community 40 - "Pill.tsx"
Cohesion: 0.22
Nodes (7): PricingCardProps, PricingFeature, PillProps, PillSize, PillVariant, SIZE_CLASSES, VARIANT_CLASSES

### Community 41 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 43 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 44 - "Pill"
Cohesion: 0.23
Nodes (12): EnrollPage(), EnrollmentConfirmation(), EnrollmentConfirmationProps, EnrollmentForm(), clearFieldError(), handleDobValueChange(), EnrollmentFormProps, formatTodayDDMMYYYY() (+4 more)

### Community 45 - "react"
Cohesion: 0.23
Nodes (7): ChangePasswordPage(), metadata, LoginPage(), metadata, ChangePasswordForm(), LoginForm(), react

### Community 46 - "StaggerItem"
Cohesion: 0.23
Nodes (10): FeesAndSeats(), SPONSORED_FEATURES, STANDARD_FEATURES, useStage(), SectionActiveContext, SnapSection(), SnapSectionProps, StaggerItem() (+2 more)

### Community 47 - "HOPE Programme — Tablet (`md`) Implementation Plan"
Cohesion: 0.15
Nodes (12): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 5. Handoff Prompt for Flash Worker (+4 more)

### Community 48 - "Button"
Cohesion: 0.29
Nodes (8): ConsentPage(), ConsentPageProps, GuardianConsentForm(), GuardianConsentFormProps, FormField(), inputClassName, Button(), GuardianConsentResponse

### Community 49 - "Programme"
Cohesion: 0.25
Nodes (11): Programme(), 4. Micro-Tasks (Execute Strictly in Order), Task 1 — Update Mobile Section Padding & Header Classes in `components/Programme.tsx`, Task 2 — Ensure Ribbon Wrapper & Grid Have Zero Mobile Top/Left Offset, Task 3 — Apply Compact Mobile Card Density & Tag Sizing, Task 4 — Full Automated & Multi-Viewport Verification, 4. Micro-Tasks (Execute Strictly in Order), Task 1 — Update `SnapSection` & Header Typography Classes in `components/Programme.tsx` (+3 more)

### Community 50 - "4. Micro-Tasks (Execute Strictly in Order)"
Cohesion: 0.18
Nodes (10): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, HOPE Curriculum — Tablet (`md`) Implementation Plan, Task 1 — Update `components/CurriculumCard.tsx` for Horizontal Tablet (`md:`) Layout (Single DOM), Task 2 — Update `SnapSection`, Header & Grid Classes in `components/Curriculum.tsx`, Task 3 — Add Tablet Vertical Colored Dot-and-Arrow Connector Rail in `components/Curriculum.tsx` (+2 more)

### Community 51 - "4. Micro-Tasks (Execute Strictly in Order)"
Cohesion: 0.20
Nodes (9): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, HOPE Curriculum — Smartphone (`base` / `< 768px`) Implementation Plan, Task 2 — Update Section Padding, Header & Grid Classes in `components/Curriculum.tsx`, Task 3 — Make Vertical Colored Connector Rail Visible on Mobile & Tablet (`flex lg:hidden`), Task 4 — Compact Mobile Footer CTA & Hide PDF/Certificate Below `lg:` (+1 more)

### Community 52 - "4. Micro-Tasks (Execute Strictly in Order)"
Cohesion: 0.20
Nodes (9): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, HOPE Curriculum — Tablet (`md`) Implementation Plan, Task 2 — Update `SnapSection`, Header & Grid Classes in `components/Curriculum.tsx`, Task 3 — Add Tablet Vertical Colored Dot-and-Arrow Connector Rail in `components/Curriculum.tsx`, Task 4 — Center Tablet Footer CTA & Hide PDF/Certificate Block on Tablet (`md:`) Only (+1 more)

### Community 53 - "Button.tsx"
Cohesion: 0.25
Nodes (7): ButtonProps, ButtonShape, ButtonSize, ButtonVariant, SHAPE_CLASSES, SIZE_CLASSES, VARIANT_CLASSES

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `enrollments.ts` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `react`, `Safeguarding.tsx`, `Orientation`, `react`, `Hero.tsx`, `Pill.tsx`, `Pill`, `react`, `about/page.tsx`, `curriculum/page.tsx`, `Button`, `service.ts`, `Button.tsx`?**
  _High betweenness centrality (0.200) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `Task 3: Create `app/about/page.tsx`` and `Task 1: PricingCard Component`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Dependencies & Loading Screen` be split into smaller, more focused modules?**
  _Cohesion score 0.07394957983193277 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `Safeguarding.tsx`, `Curriculum`, `Orientation`, `react`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `StudentFormSections.tsx`, `StaggerItem.tsx`, `CurriculumCard`, `react`, `app/page.tsx`, `types.ts`, `Pill.tsx`, `Pill`, `StaggerItem`, `Button`, `Button.tsx`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Pill()` (e.g. with `Task 3: Create `app/about/page.tsx`` and `Task 1: PricingCard Component`) actually correct?**
  _`Pill()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `App Layout, Navbar & API` be split into smaller, more focused modules?**
  _Cohesion score 0.13157894736842105 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `App Layout, Navbar & API`, `react`, `PricingCard`, `Curriculum`, `types.ts`, `react`, `Hero.tsx`, `Pill.tsx`, `Pill`, `react`, `about/page.tsx`, `curriculum/page.tsx`, `1. Required Reasoning & Calculations (Show Your Work First)`, `Button.tsx`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._