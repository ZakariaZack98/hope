# Graph Report - hope  (2026-12-28)

## Corpus Check
- 140 files · ~110,939 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .avif 11, (none) 2, .ini 1)

## Summary
- 1086 nodes · 2168 edges · 64 communities (56 shown, 8 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 135 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `af7e6ef3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Dependencies & Loading Screen
- App Layout, Navbar & API
- 1. Pre-Execution Reasoning & Calculations
- Programme
- TypeScript Configuration
- schedules/service.ts
- Curriculum
- Orientation
- Pill
- Hero.tsx
- 1. Required Reasoning & Calculations (Show Your Work First)
- about/page.tsx
- curriculum/page.tsx
- 1. Required Reasoning & Calculations (Show Your Work First)
- 1. Required Reasoning & Calculations (Show Your Work First)
- Seamless Scroll-Snap & Ambient Background Design
- next
- HOPE by AFF: Full Curriculum
- AdminEnrollmentsClient.tsx
- Button.tsx
- StaggerItem.tsx
- HomepageBackdrop.tsx
- 1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)
- 1.1 Viewport Budget Math (`768×1024` and `834×1194`)
- HOPE by AFF: Programme Policy, Safeguarding & Governance
- 1.1 Viewport Budget Math (`768×1024` and `834×1194`)
- connectMongo
- AGENTS.md
- hope-orientation-mobile/progress.md
- hope-orientation-tablet/progress.md
- batches/service.ts
- next
- StaggerItem.tsx
- enrollments.ts
- PricingCard
- notices/service.ts
- types.ts
- app/page.tsx
- 4. MongoDB Collections & Data Model
- indexes.ts
- 4. MongoDB Collections & Data Model
- EnrollmentForm.tsx
- react
- Safeguarding.tsx
- MissionAndGovernanceSection.tsx
- StudentFormSections.tsx
- EnrollmentForm.tsx
- 4. Micro-Tasks (Execute Strictly in Order)
- dependencies
- Button
- 1. Pre-Execution Reasoning & Calculations
- 1. Findings — Confirmation (After Slice A–C & N1–N4 Fixes)
- StaggerItem
- LoginForm.tsx
- HOPE Fees & Seats — Tablet (`md`) Implementation Plan
- 1. Pre-Execution Reasoning & Calculations
- 1. Pre-Execution Reasoning & Calculations
- ChangePasswordForm.tsx
- AdminSchedulesClient
- scripts
- next.config.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 55 edges
2. `react` - 49 edges
3. `rateLimit()` - 46 edges
4. `requireAdmin()` - 39 edges
5. `Button()` - 39 edges
6. `connectMongo()` - 31 edges
7. `Pill()` - 31 edges
8. `hasValidOrigin()` - 28 edges
9. `Curriculum()` - 23 edges
10. `EnrollmentDocument` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Task 1 — Update `components/CurriculumCard.tsx` for Mobile + Tablet Horizontal Card (Single DOM)` --references--> `CurriculumCard()`  [INFERRED]
  docs/plans/hope-curriculum-mobile-plan.md → components/CurriculumCard.tsx
- `1.3 Layer & Stacking Contract (`z-index` Table)` --references--> `CurriculumCard()`  [INFERRED]
  docs/plans/hope-curriculum-tablet-plan.md → components/CurriculumCard.tsx
- `1.3 Layer & Stacking Contract (`z-index` Table)` --references--> `CurriculumCard()`  [INFERRED]
  docs/superpowers/plans/hope-curriculum-tablet-plan.md → components/CurriculumCard.tsx
- `1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`)` --references--> `PricingCard()`  [INFERRED]
  docs/plans/hope-fees-mobile-plan.md → components/PricingCard.tsx
- `1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`)` --references--> `PricingCard()`  [INFERRED]
  docs/plans/hope-fees-tablet-plan.md → components/PricingCard.tsx

## Import Cycles
- 2-file cycle: `lib/enrollments/inMemoryRepository.ts -> lib/enrollments/repository.ts -> lib/enrollments/inMemoryRepository.ts`

## Communities (64 total, 8 thin omitted)

### Community 0 - "Dependencies & Loading Screen"
Cohesion: 0.15
Nodes (18): devDependencies, autoprefixer@^10.7.1, postcss@^8.5.35, tailwindcss@^3.4.19, @types/node@^26.6.12, @types/react@^19.3.4, @types/react-dom@^19.3.0, typescript@^7.0.2 (+10 more)

### Community 1 - "App Layout, Navbar & API"
Cohesion: 0.12
Nodes (15): jakarta, metadata, playfair, RootLayout(), Navbar(), NavbarLogo(), NAV_ITEMS, NavbarNav() (+7 more)

### Community 2 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.18
Nodes (10): 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Vertical Connector Rail & Node Alignment (`block md:hidden`), 1.3 Card Component Anatomy & Overhanging Badge Contract at `390px`, 1.4 Layer & Stacking Contract (`z-index` Table), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Forbidden List, 4. Worker Handoff Block, Budget Table at `390×844` (`100svh = 844px`) (+2 more)

### Community 3 - "Programme"
Cohesion: 0.06
Nodes (35): Programme(), 1.1 Explicit User Requirement — No Side Lines or Dots on Mobile, 1.2 Viewport Budget Math (`390×844`, `360×800`, and `430×932`), 1.3 Typography Scale & Line-Break Audit at `390px`, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `sm` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess) (+27 more)

### Community 4 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "schedules/service.ts"
Cohesion: 0.18
Nodes (17): STATUS_BADGE, MongooseCache, ClassScheduleModel, ClassScheduleSchema, IClassSchedule, MEETING_PLATFORM_VALUES, MeetingPlatform, SCHEDULE_STATUS_VALUES (+9 more)

### Community 6 - "Curriculum"
Cohesion: 0.13
Nodes (18): ArrowRightIcon(), BookStethoscopeIcon(), bottomReveal, Curriculum(), GraduationCapIcon(), MedicalKitIcon(), textReveal, 4. Micro-Tasks (Execute Strictly in Order) (+10 more)

### Community 7 - "Orientation"
Cohesion: 0.06
Nodes (36): ArrowRightIcon(), Orientation(), SparkleIcon(), 1.1 Pre-Existing Bug Found During Audit, 1.2 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.3 WCAG Contrast Audit (`#FFFCFD` / `#FFF8F9` Card Surface), 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`) (+28 more)

### Community 8 - "Pill"
Cohesion: 0.06
Nodes (39): AdminBatchesPage(), AdminEnrollmentsPage(), AdminNoticesPage(), AdminIndexPage(), AdminSchedulesPage(), GET(), FaqHandbookPage(), GENERAL_FAQS (+31 more)

### Community 9 - "Hero.tsx"
Cohesion: 0.17
Nodes (15): ArrowRightIcon(), BadgeSparkleIcon(), floatPill, floatPillRight, floatRect, floatSlow, HeadlineSparkleIcon(), Hero() (+7 more)

### Community 13 - "1. Required Reasoning & Calculations (Show Your Work First)"
Cohesion: 0.08
Nodes (24): 1.1 Content-to-Card Fidelity & Legal Boundary Audit, 1.2 Asset & Image Integration Contract, 1.3 Child Safeguarding Helpline & Badge Highlight Math, 1.4 Allowed vs. Prohibited Camp Task Layout (Section 4), 1.5 Layer & Stacking Contract (`z-index` Table), 1.6 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Required Reasoning & Calculations (Show Your Work First), 2.1 `components/policy/policyData.ts` Exports (+16 more)

### Community 14 - "about/page.tsx"
Cohesion: 0.12
Nodes (21): AboutPage(), goalIcons, metadata, metricIcons, CAMP_AND_CERTIFICATION_POINTS, CurriculumModule, GYNAECOLOGIST_SUPPORT_POINTS, HelplineItem (+13 more)

### Community 15 - "curriculum/page.tsx"
Cohesion: 0.12
Nodes (23): CurriculumPage(), metadata, renderIcon(), CAMP_POINTS, CERTIFICATION_REQUIREMENTS, CertificationRequirement, CLASSES, HelplineItem (+15 more)

### Community 16 - "1. Required Reasoning & Calculations (Show Your Work First)"
Cohesion: 0.09
Nodes (22): 12-Class `<ol>` Grid Width Budget (Longest label: `"Metabolic Health & Cancer Awareness"`, 35 chars), 1.1 Content-to-Card Fidelity & Omission Audit, 1.2 Asset & Image Integration Contract, 1.3 12-Class Grid & Timing Strip Math, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg` / `xl`), 1. Required Reasoning & Calculations (Show Your Work First), 2.1 `components/about/aboutData.ts` Exports (+14 more)

### Community 17 - "1. Required Reasoning & Calculations (Show Your Work First)"
Cohesion: 0.09
Nodes (21): 1.1 Content-to-Card Fidelity & Safety Audit, 1.2 45-Minute Timeline Bar Math (`5m / 20m / 10m / 7m / 3m`), 1.3 12-Class & 4-Practical Grid Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Required Reasoning & Calculations (Show Your Work First), 2.1 `components/curriculum/curriculumData.ts` Exports, 2.2 `components/curriculum/CurriculumReveal.tsx` Contract (+13 more)

### Community 18 - "Seamless Scroll-Snap & Ambient Background Design"
Cohesion: 0.14
Nodes (13): 1. Seamless Shared Ambient Backdrop (`components/HomepageBackdrop.tsx`, `"use client"`), 2. Reusable Section & Scroll-Transition Wrapper (`components/SnapSection.tsx` + `components/SectionReveal.tsx`), 3. Responsive Fit for Smaller Laptops & Large Desktops, 4. Extending to Future Sections, Anti-Goals, Approaches Considered, Constraints, Goals (+5 more)

### Community 19 - "next"
Cohesion: 0.13
Nodes (25): POST(), POST(), POST(), hashPassword(), scryptAsync, verifyPassword(), changePasswordSchema, loginSchema (+17 more)

### Community 20 - "HOPE by AFF: Full Curriculum"
Cohesion: 0.15
Nodes (12): 12 Online Theory Classes, 4 Offline Practical Trainings, Compulsory Medical Camp Volunteering, Health Ambassador Certification & Support, HOPE by AFF: Full Curriculum, How Each 45-Minute Online Class Runs, Practical 1: Basic First Aid, Practical 2: CPR and Emergency Response (+4 more)

### Community 21 - "AdminEnrollmentsClient.tsx"
Cohesion: 0.10
Nodes (23): AdminEnrollmentsClient(), handleApprove(), handleDeactivate(), handleStatusUpdate(), openDetail(), CONSENT_LABELS, fmtDate(), STATUS_BADGE (+15 more)

### Community 22 - "Button.tsx"
Cohesion: 0.18
Nodes (9): PricingCardProps, PricingFeature, ButtonProps, ButtonShape, ButtonSize, ButtonVariant, SHAPE_CLASSES, SIZE_CLASSES (+1 more)

### Community 23 - "StaggerItem.tsx"
Cohesion: 0.14
Nodes (9): BlobState, HomepageBackdropProps, SECTION_THEMES, SectionTheme, JOURNEY_PARTS, JourneyPart, SparkleIcon(), motion (+1 more)

### Community 24 - "HomepageBackdrop.tsx"
Cohesion: 0.14
Nodes (13): HomepageBackdrop(), 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List (+5 more)

### Community 25 - "1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)"
Cohesion: 0.15
Nodes (12): 1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`), 1.2 Typography Scale & Line-Break Audit at `390px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 5. Handoff Prompt for Flash Worker (+4 more)

### Community 26 - "1.1 Viewport Budget Math (`768×1024` and `834×1194`)"
Cohesion: 0.15
Nodes (12): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit at `768px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 5. Handoff Prompt for Flash Worker (+4 more)

### Community 27 - "HOPE by AFF: Programme Policy, Safeguarding & Governance"
Cohesion: 0.25
Nodes (7): 1. Enrolment, Consent & Eligibility, 2. Role Scope & Certificate Boundaries, 3. Child Safeguarding & Online Conduct, 4. Practical Training & Medical Camp Safety Rules, 5. Privacy, Data Protection & Consultation Terms, 6. Pre-Launch Confirmations & Governance Notes, HOPE by AFF: Programme Policy, Safeguarding & Governance

### Community 28 - "1.1 Viewport Budget Math (`768×1024` and `834×1194`)"
Cohesion: 0.25
Nodes (8): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit at `768px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Check at `834×1194` (iPad Air / Pro 11" portrait), Budget Table at `768×1024` (`100svh = 1024px`), Horizontal Width & Bullet Line-Wrap Check at `768px`

### Community 29 - "connectMongo"
Cohesion: 0.28
Nodes (14): GET(), PATCH(), RouteContext, assignStudentToBatch(), getBatchDetail(), toBatchDto(), toObjectId(), toStudentSummaryDto() (+6 more)

### Community 30 - "AGENTS.md"
Cohesion: 0.50
Nodes (3): Next.js upgrade reminders, Project Rules (12-Week Fertility Literacy Program), This is NOT the Next.js you know

### Community 33 - "batches/service.ts"
Cohesion: 0.12
Nodes (24): GET(), POST(), GET(), STATUS_BADGE, BATCH_STATUS_VALUES, BatchModel, BatchSchema, BatchStatus (+16 more)

### Community 34 - "next"
Cohesion: 0.16
Nodes (24): POST(), RouteContext, DELETE(), RouteContext, POST(), RouteContext, GET(), PATCH() (+16 more)

### Community 35 - "StaggerItem.tsx"
Cohesion: 0.16
Nodes (15): MissionReveal(), MissionRevealProps, SectionStageProps, StageContext, StageContextValue, StagePhase, useStage(), SectionActiveContext (+7 more)

### Community 36 - "enrollments.ts"
Cohesion: 0.12
Nodes (25): POST(), RouteContext, GET(), ✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD), adminApproveEnrollmentSchema, AdminLinkedUserSummary, adminListQuerySchema, adminUpdateEnrollmentSchema (+17 more)

### Community 37 - "PricingCard"
Cohesion: 0.13
Nodes (15): PricingCard(), 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Worker Handoff Block, HOPE Fees & Seats — Smartphone (`base` / `< 768px`) Implementation Plan, Task 1 — Compact Mobile `flex-row` Card Anatomy in `components/PricingCard.tsx`, Task 2 — Tighten Mobile Section Padding, Header & Assistance Banner in `components/FeesAndSeats.tsx` (+7 more)

### Community 38 - "notices/service.ts"
Cohesion: 0.24
Nodes (12): INotice, NOTICE_PRIORITY_VALUES, NOTICE_SCOPE_VALUES, NoticeModel, NoticePriority, NoticeSchema, NoticeScope, createNoticeSchema (+4 more)

### Community 39 - "types.ts"
Cohesion: 0.06
Nodes (43): GET(), RouteContext, POST(), RouteContext, POST(), getInMemoryEnrollmentRepository(), InMemoryEnrollmentRepository, getMongoEnrollmentRepository() (+35 more)

### Community 40 - "app/page.tsx"
Cohesion: 0.29
Nodes (8): Home(), HOMEPAGE_SECTIONS, FeesAndSeats(), SPONSORED_FEATURES, STANDARD_FEATURES, SectionStage(), SnapSection(), Navbar Active Indicator Design Doc

### Community 41 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 43 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 44 - "EnrollmentForm.tsx"
Cohesion: 0.25
Nodes (13): clearFieldError(), handleDobValueChange(), handleSubmit(), calculateAgeFromDob(), consentDateSchema, CreateEnrollmentInput, createEnrollmentSchema, dateSchema (+5 more)

### Community 45 - "react"
Cohesion: 0.20
Nodes (10): Footer(), GlowingHopeLogo(), PROGRAMME_LINKS, SAFETY_LINKS, SOCIAL_LINKS, WarningIcon(), DoctorProfile, DOCTORS (+2 more)

### Community 46 - "Safeguarding.tsx"
Cohesion: 0.13
Nodes (22): ANIMATION_CONFIGS, ArrowRightIcon(), FivePointStar(), FourPointSparkle(), HeartHandsEmblem(), LEFT_PILLARS, ORDER_CLASSES, PillarData (+14 more)

### Community 47 - "MissionAndGovernanceSection.tsx"
Cohesion: 0.15
Nodes (18): ChevronIcon(), DirectorsCarousel(), DirectorsCarouselProps, ArrowRightIcon(), CommitmentIcon(), DownloadIcon(), GOVERNANCE_COMMITMENTS, GOVERNANCE_DIRECTORS (+10 more)

### Community 48 - "StudentFormSections.tsx"
Cohesion: 0.16
Nodes (10): autoFormatDDMMYYYY(), bangladeshiDatePlaceholder, bangladeshiPhonePlaceholders, DatePickerInput(), DatePickerInputProps, FormFieldProps, FormSectionProps, fromIsoDate() (+2 more)

### Community 49 - "EnrollmentForm.tsx"
Cohesion: 0.25
Nodes (10): EnrollPage(), EnrollmentConfirmation(), EnrollmentConfirmationProps, EnrollmentForm(), EnrollmentFormProps, formatTodayDDMMYYYY(), FormField(), FormSection() (+2 more)

### Community 50 - "4. Micro-Tasks (Execute Strictly in Order)"
Cohesion: 0.13
Nodes (14): CurriculumCard(), CurriculumCardProps, THEME_STYLES, Task 1 — Update `components/CurriculumCard.tsx` for Horizontal Tablet (`md:`) Layout (Single DOM), 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker (+6 more)

### Community 51 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, framer-motion@^15.0.3, mongoose@^9.13.6, motion@^15.0.3, next@^16.5.3, react@^19.3.1, react-dom@^19.3.1, zod@^4.6.7 (+3 more)

### Community 52 - "Button"
Cohesion: 0.31
Nodes (7): ConsentPage(), ConsentPageProps, GuardianConsentForm(), GuardianConsentFormProps, inputClassName, Button(), GuardianConsentResponse

### Community 53 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.15
Nodes (12): 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`), 1.2 2×2 Grid, Title Width & Badge Overhang Contract at `768px`, 1.3 Copy & Illustration Integrity Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Forbidden List, 4. Worker Handoff Block (+4 more)

### Community 54 - "1. Findings — Confirmation (After Slice A–C & N1–N4 Fixes)"
Cohesion: 0.17
Nodes (16): PATCH(), GET(), POST(), isValidIsoDate(), canonicalizeMeetingUrl(), createSchedule(), createScheduleSchema, isAllowedMeetingUrl() (+8 more)

### Community 55 - "StaggerItem"
Cohesion: 0.27
Nodes (10): ArrowRightIcon(), BenefitIcon(), BenefitIconName, BenefitItem, BENEFITS_ITEMS, ClipboardIcon(), COMPLETION_REQUIREMENTS, SparkleIcon() (+2 more)

### Community 56 - "LoginForm.tsx"
Cohesion: 0.43
Nodes (5): LoginPage(), metadata, getSafeRedirectPath(), LoginForm(), handleSubmit()

### Community 57 - "HOPE Fees & Seats — Tablet (`md`) Implementation Plan"
Cohesion: 0.22
Nodes (8): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Worker Handoff Block, HOPE Fees & Seats — Tablet (`md`) Implementation Plan, Task 1 — Update `components/PricingCard.tsx` (`tabular-nums`, Tight `md:` Rhythm, `48px` CTA & Fix `lg:p-4.5`), Task 2 — Update Section Padding, Header & Grid Classes in `components/FeesAndSeats.tsx`, Task 3 — Full Automated & Multi-Viewport Verification

### Community 58 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.25
Nodes (8): 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Card Anatomy, Illustration Scaling & CTA Fit at `375px` / `390px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Table at `390×844` (`100svh = 844px`), Multi-Phone Viewport Check

### Community 59 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.25
Nodes (8): 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`), 1.2 Card Anatomy, Illustration Balance & CTA Audit at `768px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Check at `834×1194` (iPad Air / Pro 11" portrait), Budget Table at `768×1024` (`100svh = 1024px`)

### Community 60 - "ChangePasswordForm.tsx"
Cohesion: 0.47
Nodes (3): ChangePasswordPage(), metadata, ChangePasswordForm()

### Community 62 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `Pill`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `next`, `Button.tsx`, `connectMongo`, `batches/service.ts`, `enrollments.ts`, `types.ts`, `react`, `Safeguarding.tsx`, `MissionAndGovernanceSection.tsx`, `EnrollmentForm.tsx`, `dependencies`, `Button`, `1. Findings — Confirmation (After Slice A–C & N1–N4 Fixes)`, `StaggerItem`, `LoginForm.tsx`, `ChangePasswordForm.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.217) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `rateLimit()` (e.g. with `✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD)` and `1. Previous Findings — Confirmation`) actually correct?**
  _`rateLimit()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `Dependencies & Loading Screen` be split into smaller, more focused modules?**
  _Cohesion score 0.14619883040935672 - nodes in this community are weakly interconnected._
- **Why does `react` connect `StaggerItem.tsx` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `schedules/service.ts`, `Curriculum`, `Pill`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `AdminEnrollmentsClient.tsx`, `Button.tsx`, `batches/service.ts`, `StaggerItem.tsx`, `notices/service.ts`, `app/page.tsx`, `react`, `Safeguarding.tsx`, `MissionAndGovernanceSection.tsx`, `StudentFormSections.tsx`, `EnrollmentForm.tsx`, `4. Micro-Tasks (Execute Strictly in Order)`, `dependencies`, `Button`, `StaggerItem`, `LoginForm.tsx`, `ChangePasswordForm.tsx`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `requireAdmin()` (e.g. with `✅ Phase 2 — Admin Enrollment Queue, Atomic Approval ও Student Provisioning` and `✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD)`) actually correct?**
  _`requireAdmin()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `App Layout, Navbar & API` be split into smaller, more focused modules?**
  _Cohesion score 0.11857707509881422 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `batches/service.ts`, `App Layout, Navbar & API`, `schedules/service.ts`, `notices/service.ts`, `Curriculum`, `Pill`, `Hero.tsx`, `PricingCard`, `about/page.tsx`, `curriculum/page.tsx`, `1. Required Reasoning & Calculations (Show Your Work First)`, `EnrollmentForm.tsx`, `AdminEnrollmentsClient.tsx`, `Button.tsx`, `LoginForm.tsx`, `ChangePasswordForm.tsx`, `AdminSchedulesClient`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._