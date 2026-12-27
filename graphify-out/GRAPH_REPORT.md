# Graph Report - hope  (2026-12-27)

## Corpus Check
- 139 files · ~109,870 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .avif 11, (none) 2, .ini 1)

## Summary
- 1080 nodes · 2139 edges · 58 communities (52 shown, 6 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 111 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `454d84e4`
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
- Button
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
- batches/service.ts
- rateLimit
- app/page.tsx
- enrollments.ts
- PricingCard
- enrollments/service.ts
- EnrollmentDocument
- app/page.tsx
- 4. MongoDB Collections & Data Model
- indexes.ts
- 4. MongoDB Collections & Data Model
- EnrollmentForm.tsx
- react
- Safeguarding.tsx
- MissionAndGovernanceSection.tsx
- StudentFormSections.tsx
- types.ts
- 4. Micro-Tasks (Execute Strictly in Order)
- 4. Micro-Tasks (Execute Strictly in Order)
- 4. Micro-Tasks (Execute Strictly in Order)
- 1. Pre-Execution Reasoning & Calculations
- connectMongo
- StaggerItem
- LoginForm.tsx
- notifier.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 55 edges
2. `react` - 49 edges
3. `rateLimit()` - 45 edges
4. `Button()` - 39 edges
5. `requireAdmin()` - 37 edges
6. `connectMongo()` - 31 edges
7. `Pill()` - 31 edges
8. `hasValidOrigin()` - 26 edges
9. `Curriculum()` - 23 edges
10. `EnrollmentDocument` - 21 edges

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

## Communities (58 total, 6 thin omitted)

### Community 0 - "Dependencies & Loading Screen"
Cohesion: 0.07
Nodes (34): dependencies, framer-motion@^15.0.3, mongoose@^9.13.6, motion@^15.0.3, next@^16.5.3, react@^19.3.1, react-dom@^19.3.1, zod@^4.6.7 (+26 more)

### Community 1 - "App Layout, Navbar & API"
Cohesion: 0.12
Nodes (15): jakarta, metadata, playfair, RootLayout(), Navbar(), NavbarLogo(), NAV_ITEMS, NavbarNav() (+7 more)

### Community 2 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.12
Nodes (17): HeartHandsEmblem(), 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Vertical Connector Rail & Node Alignment (`block md:hidden`), 1.3 Card Component Anatomy & Overhanging Badge Contract at `390px`, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Forbidden List (+9 more)

### Community 3 - "Programme"
Cohesion: 0.06
Nodes (35): Programme(), 1.1 Explicit User Requirement — No Side Lines or Dots on Mobile, 1.2 Viewport Budget Math (`390×844`, `360×800`, and `430×932`), 1.3 Typography Scale & Line-Break Audit at `390px`, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `sm` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess) (+27 more)

### Community 4 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "schedules/service.ts"
Cohesion: 0.06
Nodes (42): STATUS_BADGE, AdminSchedulesClient(), isSafeHttpsUrl(), STATUS_BADGE, BATCH_STATUS_VALUES, BatchSchema, BatchStatus, IBatch (+34 more)

### Community 6 - "Curriculum"
Cohesion: 0.29
Nodes (7): ArrowRightIcon(), BookStethoscopeIcon(), bottomReveal, Curriculum(), GraduationCapIcon(), MedicalKitIcon(), textReveal

### Community 7 - "Orientation"
Cohesion: 0.06
Nodes (36): ArrowRightIcon(), Orientation(), SparkleIcon(), 1.1 Pre-Existing Bug Found During Audit, 1.2 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.3 WCAG Contrast Audit (`#FFFCFD` / `#FFF8F9` Card Surface), 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`) (+28 more)

### Community 8 - "Pill"
Cohesion: 0.05
Nodes (42): AdminBatchesPage(), AdminEnrollmentsPage(), AdminNoticesPage(), AdminIndexPage(), AdminSchedulesPage(), GET(), EnrollPage(), FaqHandbookPage() (+34 more)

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
Cohesion: 0.11
Nodes (28): POST(), POST(), POST(), hashPassword(), scryptAsync, verifyPassword(), changePasswordSchema, loginSchema (+20 more)

### Community 20 - "HOPE by AFF: Full Curriculum"
Cohesion: 0.15
Nodes (12): 12 Online Theory Classes, 4 Offline Practical Trainings, Compulsory Medical Camp Volunteering, Health Ambassador Certification & Support, HOPE by AFF: Full Curriculum, How Each 45-Minute Online Class Runs, Practical 1: Basic First Aid, Practical 2: CPR and Emergency Response (+4 more)

### Community 21 - "AdminEnrollmentsClient.tsx"
Cohesion: 0.19
Nodes (13): AdminEnrollmentsClient(), handleApprove(), handleDeactivate(), handleStatusUpdate(), openDetail(), CONSENT_LABELS, fmtDate(), STATUS_BADGE (+5 more)

### Community 22 - "Button"
Cohesion: 0.13
Nodes (16): ChangePasswordPage(), metadata, ConsentPage(), ConsentPageProps, ChangePasswordForm(), GuardianConsentForm(), GuardianConsentFormProps, FormField() (+8 more)

### Community 23 - "StaggerItem.tsx"
Cohesion: 0.13
Nodes (9): JOURNEY_PARTS, JourneyPart, SparkleIcon(), EASE_ENTER, EASE_EXIT, PRESET_STATES, StaggerItemProps, StaggerPreset (+1 more)

### Community 24 - "HomepageBackdrop.tsx"
Cohesion: 0.17
Nodes (11): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit, 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 5. Handoff Prompt for Flash Worker, Budget Check at `834×1194` (`100svh = 1194px`) (+3 more)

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

### Community 33 - "batches/service.ts"
Cohesion: 0.11
Nodes (28): GET(), PATCH(), RouteContext, POST(), RouteContext, GET(), POST(), GET() (+20 more)

### Community 34 - "rateLimit"
Cohesion: 0.15
Nodes (24): DELETE(), RouteContext, PATCH(), PATCH(), RouteContext, PATCH(), RouteContext, GET() (+16 more)

### Community 35 - "app/page.tsx"
Cohesion: 0.18
Nodes (10): BlobState, HomepageBackdrop(), HomepageBackdropProps, SECTION_THEMES, SectionTheme, SectionStageProps, StageContext, StageContextValue (+2 more)

### Community 36 - "enrollments.ts"
Cohesion: 0.14
Nodes (21): POST(), RouteContext, POST(), RouteContext, GET(), RouteContext, GET(), adminApproveEnrollmentSchema (+13 more)

### Community 37 - "PricingCard"
Cohesion: 0.06
Nodes (40): FeesAndSeats(), PricingCard(), 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Card Anatomy, Illustration Scaling & CTA Fit at `375px` / `390px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations (+32 more)

### Community 38 - "enrollments/service.ts"
Cohesion: 0.16
Nodes (20): GET(), RouteContext, POST(), RouteContext, POST(), extractFirstName(), generateConsentToken(), generateObjectIdHex() (+12 more)

### Community 39 - "EnrollmentDocument"
Cohesion: 0.10
Nodes (20): HOPE by AFF — ব্যাকেন্ড প্রগ্রেস ট্র্যাকার, ✅ Phase 0 — এনরলমেন্ট সিকিউরিটি হার্ডেনিং ও MongoDB মাইগ্রেশন, ✅ Phase 1 — Authentication, Sessions, RBAC ও First-Login Password Change, ✅ Phase 2 — Admin Enrollment Queue, Atomic Approval ও Student Provisioning, প্রি-ফেজ-৩ সিকিউরিটি ফিক্স ও অনুমোদিত নিয়মাবলী, প্রি-ফেজ-৩ সিকিউরিটি ফিক্স (সম্পন্ন), পরবর্তী করণীয় (Phase 4), ব্লুপ্রিন্ট বনাম বাস্তব কোডের সামঞ্জস্য নোট (+12 more)

### Community 40 - "app/page.tsx"
Cohesion: 0.27
Nodes (7): Home(), HOMEPAGE_SECTIONS, SPONSORED_FEATURES, STANDARD_FEATURES, SectionStage(), SnapSection(), Navbar Active Indicator Design Doc

### Community 41 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 43 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 44 - "EnrollmentForm.tsx"
Cohesion: 0.18
Nodes (19): EnrollmentConfirmation(), EnrollmentForm(), clearFieldError(), handleDobValueChange(), handleSubmit(), EnrollmentFormProps, formatTodayDDMMYYYY(), FormSection() (+11 more)

### Community 45 - "react"
Cohesion: 0.20
Nodes (11): Footer(), GlowingHopeLogo(), PROGRAMME_LINKS, SAFETY_LINKS, SOCIAL_LINKS, WarningIcon(), DoctorProfile, DOCTORS (+3 more)

### Community 46 - "Safeguarding.tsx"
Cohesion: 0.14
Nodes (21): MissionReveal(), MissionRevealProps, ANIMATION_CONFIGS, ArrowRightIcon(), FivePointStar(), FourPointSparkle(), LEFT_PILLARS, ORDER_CLASSES (+13 more)

### Community 47 - "MissionAndGovernanceSection.tsx"
Cohesion: 0.15
Nodes (18): ChevronIcon(), DirectorsCarousel(), DirectorsCarouselProps, ArrowRightIcon(), CommitmentIcon(), DownloadIcon(), GOVERNANCE_COMMITMENTS, GOVERNANCE_DIRECTORS (+10 more)

### Community 48 - "StudentFormSections.tsx"
Cohesion: 0.15
Nodes (11): autoFormatDDMMYYYY(), bangladeshiDatePlaceholder, bangladeshiPhonePlaceholders, DatePickerInput(), DatePickerInputProps, FormFieldProps, FormSectionProps, fromIsoDate() (+3 more)

### Community 49 - "types.ts"
Cohesion: 0.15
Nodes (12): EnrollmentConfirmationProps, AccompanyingPreference, ConsultationSupportSubdocument, CreateEnrollmentResponse, EmergencyContactSubdocument, EnrollmentAuditEvent, GuardianConsentResponse, GuardianConsentSubdocument (+4 more)

### Community 50 - "4. Micro-Tasks (Execute Strictly in Order)"
Cohesion: 0.18
Nodes (10): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, HOPE Curriculum — Tablet (`md`) Implementation Plan, Task 1 — Update `components/CurriculumCard.tsx` for Horizontal Tablet (`md:`) Layout (Single DOM), Task 2 — Update `SnapSection`, Header & Grid Classes in `components/Curriculum.tsx`, Task 3 — Add Tablet Vertical Colored Dot-and-Arrow Connector Rail in `components/Curriculum.tsx` (+2 more)

### Community 51 - "4. Micro-Tasks (Execute Strictly in Order)"
Cohesion: 0.20
Nodes (9): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, HOPE Curriculum — Smartphone (`base` / `< 768px`) Implementation Plan, Task 2 — Update Section Padding, Header & Grid Classes in `components/Curriculum.tsx`, Task 3 — Make Vertical Colored Connector Rail Visible on Mobile & Tablet (`flex lg:hidden`), Task 4 — Compact Mobile Footer CTA & Hide PDF/Certificate Below `lg:` (+1 more)

### Community 52 - "4. Micro-Tasks (Execute Strictly in Order)"
Cohesion: 0.20
Nodes (9): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, HOPE Curriculum — Tablet (`md`) Implementation Plan, Task 2 — Update `SnapSection`, Header & Grid Classes in `components/Curriculum.tsx`, Task 3 — Add Tablet Vertical Colored Dot-and-Arrow Connector Rail in `components/Curriculum.tsx`, Task 4 — Center Tablet Footer CTA & Hide PDF/Certificate Block on Tablet (`md:`) Only (+1 more)

### Community 53 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.15
Nodes (12): 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`), 1.2 2×2 Grid, Title Width & Badge Overhang Contract at `768px`, 1.3 Copy & Illustration Integrity Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Forbidden List, 4. Worker Handoff Block (+4 more)

### Community 54 - "connectMongo"
Cohesion: 0.27
Nodes (11): GET(), POST(), connectMongo(), createNotice(), listNotices(), toNoticeDto(), canonicalizeMeetingUrl(), createSchedule() (+3 more)

### Community 55 - "StaggerItem"
Cohesion: 0.27
Nodes (10): ArrowRightIcon(), BenefitIcon(), BenefitIconName, BenefitItem, BENEFITS_ITEMS, ClipboardIcon(), COMPLETION_REQUIREMENTS, SparkleIcon() (+2 more)

### Community 56 - "LoginForm.tsx"
Cohesion: 0.43
Nodes (5): LoginPage(), metadata, getSafeRedirectPath(), LoginForm(), handleSubmit()

### Community 57 - "notifier.ts"
Cohesion: 0.48
Nodes (4): ConsentLinkNotifier, getConsentLinkNotifier(), MockConsentLinkNotifier, WhatsappDeliveryStatus

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `Pill`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `Button`, `batches/service.ts`, `rateLimit`, `enrollments.ts`, `enrollments/service.ts`, `react`, `Safeguarding.tsx`, `MissionAndGovernanceSection.tsx`, `types.ts`, `connectMongo`, `StaggerItem`, `LoginForm.tsx`?**
  _High betweenness centrality (0.226) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `rateLimit()` (e.g. with `✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD)` and `1. Previous Findings — Confirmation`) actually correct?**
  _`rateLimit()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Dependencies & Loading Screen` be split into smaller, more focused modules?**
  _Cohesion score 0.07394957983193277 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `schedules/service.ts`, `Curriculum`, `Pill`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `AdminEnrollmentsClient.tsx`, `Button`, `StaggerItem.tsx`, `CurriculumCard`, `app/page.tsx`, `app/page.tsx`, `EnrollmentForm.tsx`, `Safeguarding.tsx`, `MissionAndGovernanceSection.tsx`, `StudentFormSections.tsx`, `types.ts`, `StaggerItem`, `LoginForm.tsx`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Button()` (e.g. with `Task 3: Create `app/about/page.tsx`` and `Task 1: PricingCard Component`) actually correct?**
  _`Button()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `App Layout, Navbar & API` be split into smaller, more focused modules?**
  _Cohesion score 0.11857707509881422 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `App Layout, Navbar & API`, `schedules/service.ts`, `Curriculum`, `Pill`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `1. Required Reasoning & Calculations (Show Your Work First)`, `AdminEnrollmentsClient.tsx`, `PricingCard`, `EnrollmentForm.tsx`, `types.ts`, `LoginForm.tsx`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._