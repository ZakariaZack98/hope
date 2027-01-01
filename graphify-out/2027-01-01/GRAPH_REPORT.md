# Graph Report - hope  (2026-12-31)

## Corpus Check
- 188 files · ~133,510 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .avif 15, (none) 2, .ini 1)

## Summary
- 1301 nodes · 3021 edges · 68 communities (61 shown, 7 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 179 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `62edbd76`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Dependencies & Loading Screen
- App Layout, Navbar & API
- 1. Pre-Execution Reasoning & Calculations
- Programme
- TypeScript Configuration
- requireAdmin
- Curriculum
- Orientation
- session.ts
- Hero.tsx
- 1. Required Reasoning & Calculations (Show Your Work First)
- about/page.tsx
- curriculum/page.tsx
- 1. Required Reasoning & Calculations (Show Your Work First)
- 1. Required Reasoning & Calculations (Show Your Work First)
- Seamless Scroll-Snap & Ambient Background Design
- student/service.ts
- HOPE by AFF: Full Curriculum
- attendance/service.ts
- Button
- StaggerItem.tsx
- HomepageBackdrop.tsx
- 1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)
- 1.1 Viewport Budget Math (`768×1024` and `834×1194`)
- HOPE by AFF: Programme Policy, Safeguarding & Governance
- 1.1 Viewport Budget Math (`768×1024` and `834×1194`)
- policy/page.tsx
- AGENTS.md
- hope-orientation-mobile/progress.md
- hope-orientation-tablet/progress.md
- batches/service.ts
- enrollments.ts
- StaggerItem.tsx
- formatApiError
- PricingCard
- notices/service.ts
- types.ts
- Pill
- 4. MongoDB Collections & Data Model
- indexes.ts
- 4. MongoDB Collections & Data Model
- next
- faq/page.tsx
- Safeguarding.tsx
- MissionAndGovernanceSection.tsx
- EnrollmentForm.tsx
- 1. Findings — Confirmation (After Slice A–C & N1–N4 Fixes)
- app/page.tsx
- CertificateVerifyClient.tsx
- formatDateTimeDDMMYYYY
- 1. Pre-Execution Reasoning & Calculations
- schedules/service.ts
- StaggerItem
- react
- formatApiError.ts
- AdminAttendanceClient
- StudentNav
- certificates/service.ts
- student/service.ts
- 4. Micro-Tasks (Execute Strictly in Order)
- HOPE by AFF — Final Pre-Deployment Security Audit Report
- progress.ts
- StudentCertificatesClient.tsx
- HOPE by AFF — Phase 4 Security Audit Report (Second Pass)
- HOPE by AFF — Phase 6 Security Audit Report (Second Pass)

## God Nodes (most connected - your core abstractions)
1. `next` - 82 edges
2. `rateLimit()` - 79 edges
3. `react` - 60 edges
4. `requireAdmin()` - 56 edges
5. `Button()` - 53 edges
6. `Pill()` - 53 edges
7. `formatApiError()` - 48 edges
8. `connectMongo()` - 48 edges
9. `getSessionUser()` - 42 edges
10. `hasValidOrigin()` - 41 edges

## Surprising Connections (you probably didn't know these)
- `Task 2 — Update Section Padding, Header & Grid Classes in `components/Curriculum.tsx`` --references--> `Curriculum()`  [INFERRED]
  docs/plans/hope-curriculum-mobile-plan.md → components/Curriculum.tsx
- `Task 3 — Make Vertical Colored Connector Rail Visible on Mobile & Tablet (`flex lg:hidden`)` --references--> `Curriculum()`  [INFERRED]
  docs/plans/hope-curriculum-mobile-plan.md → components/Curriculum.tsx
- `Task 4 — Compact Mobile Footer CTA & Hide PDF/Certificate Below `lg:`` --references--> `Curriculum()`  [INFERRED]
  docs/plans/hope-curriculum-mobile-plan.md → components/Curriculum.tsx
- `Task 1 — Update `components/CurriculumCard.tsx` for Mobile + Tablet Horizontal Card (Single DOM)` --references--> `CurriculumCard()`  [INFERRED]
  docs/plans/hope-curriculum-mobile-plan.md → components/CurriculumCard.tsx
- `1.3 Layer & Stacking Contract (`z-index` Table)` --references--> `CurriculumCard()`  [INFERRED]
  docs/plans/hope-curriculum-tablet-plan.md → components/CurriculumCard.tsx

## Import Cycles
- 2-file cycle: `lib/enrollments/inMemoryRepository.ts -> lib/enrollments/repository.ts -> lib/enrollments/inMemoryRepository.ts`

## Communities (68 total, 7 thin omitted)

### Community 0 - "Dependencies & Loading Screen"
Cohesion: 0.08
Nodes (31): dependencies, mongoose@^9.13.6, motion@^15.0.3, next@^16.5.3, react@^19.3.1, react-dom@^19.3.1, zod@^4.6.7, devDependencies (+23 more)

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

### Community 5 - "requireAdmin"
Cohesion: 0.09
Nodes (36): GET(), idSchema, POST(), DELETE(), RouteContext, POST(), RouteContext, GET() (+28 more)

### Community 6 - "Curriculum"
Cohesion: 0.13
Nodes (20): ArrowRightIcon(), BookStethoscopeIcon(), bottomReveal, Curriculum(), GraduationCapIcon(), MedicalKitIcon(), textReveal, CurriculumCard() (+12 more)

### Community 7 - "Orientation"
Cohesion: 0.06
Nodes (41): Footer(), GlowingHopeLogo(), PROGRAMME_LINKS, SAFETY_LINKS, SOCIAL_LINKS, WarningIcon(), Orientation(), SubscribeForm() (+33 more)

### Community 8 - "session.ts"
Cohesion: 0.13
Nodes (26): POST(), POST(), POST(), hashPassword(), scryptAsync, verifyPassword(), changePasswordSchema, loginSchema (+18 more)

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

### Community 19 - "student/service.ts"
Cohesion: 0.14
Nodes (27): GET(), GET(), GET(), GET(), GET(), GET(), ✅ Phase 5 — Student Dashboard ও Profile (Batch-Scoped, Zero-IDOR), getStudentCertificates() (+19 more)

### Community 20 - "HOPE by AFF: Full Curriculum"
Cohesion: 0.15
Nodes (12): 12 Online Theory Classes, 4 Offline Practical Trainings, Compulsory Medical Camp Volunteering, Health Ambassador Certification & Support, HOPE by AFF: Full Curriculum, How Each 45-Minute Online Class Runs, Practical 1: Basic First Aid, Practical 2: CPR and Emergency Response (+4 more)

### Community 21 - "attendance/service.ts"
Cohesion: 0.14
Nodes (18): STATUS_OPTIONS, STATUS_STYLE, ATTENDANCE_STATUS_VALUES, AttendanceModel, AttendanceSchema, AttendanceStatus, IAttendance, AttendanceLite (+10 more)

### Community 22 - "Button"
Cohesion: 0.13
Nodes (16): ConsentPage(), ConsentPageProps, metadata, AdminProgressClient(), openStudentDetail(), ATT_BADGE, GuardianConsentForm(), Button() (+8 more)

### Community 23 - "StaggerItem.tsx"
Cohesion: 0.13
Nodes (8): BlobState, HomepageBackdropProps, SECTION_THEMES, SectionTheme, JOURNEY_PARTS, JourneyPart, SparkleIcon(), motion

### Community 24 - "HomepageBackdrop.tsx"
Cohesion: 0.14
Nodes (13): HomepageBackdrop(), 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List (+5 more)

### Community 25 - "1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`)"
Cohesion: 0.25
Nodes (8): 1.1 Viewport Budget Math (`390×844`, `360×800`, and `430×932`), 1.2 Typography Scale & Line-Break Audit at `390px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Table at `390×844` (`100svh = 844px`), Horizontal Width & Top-Band Clearance Check at `390px` (and `360px`), Multi-Phone Viewport Check

### Community 26 - "1.1 Viewport Budget Math (`768×1024` and `834×1194`)"
Cohesion: 0.15
Nodes (12): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit at `768px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 5. Handoff Prompt for Flash Worker (+4 more)

### Community 27 - "HOPE by AFF: Programme Policy, Safeguarding & Governance"
Cohesion: 0.25
Nodes (7): 1. Enrolment, Consent & Eligibility, 2. Role Scope & Certificate Boundaries, 3. Child Safeguarding & Online Conduct, 4. Practical Training & Medical Camp Safety Rules, 5. Privacy, Data Protection & Consultation Terms, 6. Pre-Launch Confirmations & Governance Notes, HOPE by AFF: Programme Policy, Safeguarding & Governance

### Community 28 - "1.1 Viewport Budget Math (`768×1024` and `834×1194`)"
Cohesion: 0.15
Nodes (12): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit at `768px`, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 5. Handoff Prompt for Flash Worker (+4 more)

### Community 29 - "policy/page.tsx"
Cohesion: 0.17
Nodes (13): metadata, PolicyPage(), renderPillarIcon(), CAMP_RULES, CampRules, HelplineItem, HELPLINES, POLICY_SECTIONS (+5 more)

### Community 30 - "AGENTS.md"
Cohesion: 0.50
Nodes (3): Next.js upgrade reminders, Project Rules (12-Week Fertility Literacy Program), This is NOT the Next.js you know

### Community 33 - "batches/service.ts"
Cohesion: 0.12
Nodes (28): GET(), PATCH(), RouteContext, POST(), RouteContext, GET(), POST(), GET() (+20 more)

### Community 34 - "enrollments.ts"
Cohesion: 0.10
Nodes (29): POST(), RouteContext, POST(), RouteContext, GET(), PATCH(), RouteContext, GET() (+21 more)

### Community 35 - "StaggerItem.tsx"
Cohesion: 0.16
Nodes (15): MissionReveal(), MissionRevealProps, SafeguardingCard(), SectionStageProps, StageContext, StageContextValue, StagePhase, useStage() (+7 more)

### Community 36 - "formatApiError"
Cohesion: 0.13
Nodes (22): AdminBatchesClient(), handleAssign(), handleCreate(), handleRemove(), handleStatusChange(), AdminCertificatesClient(), handleIssue(), handleRevoke() (+14 more)

### Community 37 - "PricingCard"
Cohesion: 0.06
Nodes (40): FeesAndSeats(), PricingCard(), 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Card Anatomy, Illustration Scaling & CTA Fit at `375px` / `390px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations (+32 more)

### Community 38 - "notices/service.ts"
Cohesion: 0.21
Nodes (14): INotice, NOTICE_PRIORITY_VALUES, NOTICE_SCOPE_VALUES, NoticeModel, NoticePriority, NoticeSchema, NoticeScope, createNoticeSchema (+6 more)

### Community 39 - "types.ts"
Cohesion: 0.05
Nodes (48): GET(), RouteContext, HOPE by AFF — ব্যাকেন্ড প্রগ্রেস ট্র্যাকার, ✅ Phase 0 — এনরলমেন্ট সিকিউরিটি হার্ডেনিং ও MongoDB মাইগ্রেশন, ✅ Phase 1 — Authentication, Sessions, RBAC ও First-Login Password Change, ✅ Phase 2 — Admin Enrollment Queue, Atomic Approval ও Student Provisioning, ব্লুপ্রিন্ট বনাম বাস্তব কোডের সামঞ্জস্য নোট, সামগ্রিক অগ্রগতি (+40 more)

### Community 40 - "Pill"
Cohesion: 0.18
Nodes (19): AdminAttendancePage(), AdminBatchesPage(), AdminCertificatesPage(), AdminEnrollmentsPage(), AdminNoticesPage(), AdminIndexPage(), AdminProgressPage(), AdminSchedulesPage() (+11 more)

### Community 41 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 43 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 44 - "next"
Cohesion: 0.13
Nodes (15): PATCH(), RouteContext, GET(), POST(), POST(), RouteContext, POST(), AUTH_SECURITY_HEADERS (+7 more)

### Community 45 - "faq/page.tsx"
Cohesion: 0.24
Nodes (9): FaqHandbookPage(), GENERAL_FAQS, HANDBOOK_CHECKLIST, metadata, QUICK_FACTS, SAFETY_FAQS, FaqAccordion(), FaqAccordionProps (+1 more)

### Community 46 - "Safeguarding.tsx"
Cohesion: 0.15
Nodes (17): ANIMATION_CONFIGS, ArrowRightIcon(), FivePointStar(), FourPointSparkle(), HeartHandsEmblem(), LEFT_PILLARS, ORDER_CLASSES, PillarData (+9 more)

### Community 47 - "MissionAndGovernanceSection.tsx"
Cohesion: 0.15
Nodes (18): ChevronIcon(), DirectorsCarousel(), DirectorsCarouselProps, ArrowRightIcon(), CommitmentIcon(), DownloadIcon(), GOVERNANCE_COMMITMENTS, GOVERNANCE_DIRECTORS (+10 more)

### Community 48 - "EnrollmentForm.tsx"
Cohesion: 0.08
Nodes (36): EnrollmentConfirmation(), EnrollmentConfirmationProps, EnrollmentForm(), clearFieldError(), handleDobValueChange(), handleSubmit(), EnrollmentFormProps, formatTodayDDMMYYYY() (+28 more)

### Community 49 - "1. Findings — Confirmation (After Slice A–C & N1–N4 Fixes)"
Cohesion: 0.15
Nodes (17): PATCH(), RouteContext, GET(), POST(), isValidIsoDate(), canonicalizeMeetingUrl(), createSchedule(), createScheduleSchema (+9 more)

### Community 50 - "app/page.tsx"
Cohesion: 0.13
Nodes (14): Home(), HOMEPAGE_SECTIONS, SPONSORED_FEATURES, STANDARD_FEATURES, ArrowRightIcon(), DoctorProfile, DOCTORS, SESSION_HIGHLIGHTS (+6 more)

### Community 51 - "CertificateVerifyClient.tsx"
Cohesion: 0.17
Nodes (13): GET(), RouteContext, metadata, VerifyCertificateCodePage(), VerifyCodePageProps, metadata, VerifyCertificateIndexPage(), CertificateVerifyClient() (+5 more)

### Community 52 - "formatDateTimeDDMMYYYY"
Cohesion: 0.13
Nodes (17): StudentProgressPage(), STATUS_BADGE, CONSENT_LABELS, fmtDate(), STATUS_BADGE, STATUS_TABS, formatDateDDMMYYYY(), formatDateTimeDDMMYYYY() (+9 more)

### Community 53 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.11
Nodes (17): 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`), 1.2 2×2 Grid, Title Width & Badge Overhang Contract at `768px`, 1.3 Copy & Illustration Integrity Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Forbidden List, 3. Micro-Tasks (Execute Strictly in Order) (+9 more)

### Community 54 - "schedules/service.ts"
Cohesion: 0.19
Nodes (17): STATUS_BADGE, ClassScheduleModel, ClassScheduleSchema, IClassSchedule, MEETING_PLATFORM_VALUES, MeetingPlatform, SCHEDULE_STATUS_VALUES, SCHEDULE_TYPE_VALUES (+9 more)

### Community 55 - "StaggerItem"
Cohesion: 0.27
Nodes (10): ArrowRightIcon(), BenefitIcon(), BenefitIconName, BenefitItem, BENEFITS_ITEMS, ClipboardIcon(), COMPLETION_REQUIREMENTS, SparkleIcon() (+2 more)

### Community 56 - "react"
Cohesion: 0.17
Nodes (11): ChangePasswordPage(), metadata, LoginPage(), metadata, ChangePasswordForm(), getSafeRedirectPath(), LoginForm(), handleSubmit() (+3 more)

### Community 57 - "formatApiError.ts"
Cohesion: 0.53
Nodes (3): StudentDashboardPage(), isSafeMeetingHref(), StudentDashboardClient()

### Community 58 - "AdminAttendanceClient"
Cohesion: 0.50
Nodes (3): AdminAttendanceClient(), handleSave(), 2. Remaining / Minor Caveats (No Critical or High Issues)

### Community 59 - "StudentNav"
Cohesion: 0.19
Nodes (11): StudentNoticesPage(), StudentProfilePage(), StudentSchedulesPage(), NAV_LINKS, StudentNav(), handleLogout(), StudentNoticesClient(), StudentProfileClient() (+3 more)

### Community 60 - "certificates/service.ts"
Cohesion: 0.18
Nodes (14): CERTIFICATE_STATUS_VALUES, CertificateModel, CertificateSchema, CertificateStatus, ICertificate, PROGRAM_TITLE, AdminCertificateDto, CERTIFICATE_CODE_RE (+6 more)

### Community 61 - "student/service.ts"
Cohesion: 0.23
Nodes (10): StudentProgressBreakdown, StudentProgressDetail, StudentProgressRow, BatchModel, BatchSchema, BatchStatus, IBatch, StudentBatchSummaryDto (+2 more)

### Community 62 - "4. Micro-Tasks (Execute Strictly in Order)"
Cohesion: 0.18
Nodes (10): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, HOPE Curriculum — Smartphone (`base` / `< 768px`) Implementation Plan, Task 1 — Update `components/CurriculumCard.tsx` for Mobile + Tablet Horizontal Card (Single DOM), Task 2 — Update Section Padding, Header & Grid Classes in `components/Curriculum.tsx`, Task 3 — Make Vertical Colored Connector Rail Visible on Mobile & Tablet (`flex lg:hidden`) (+2 more)

### Community 63 - "HOPE by AFF — Final Pre-Deployment Security Audit Report"
Cohesion: 0.22
Nodes (8): 1. Go / No-Go Deployment Verdict, 3. Pre-Deploy Hardening Fixes Applied, 5. Final Pre-Deploy Checklist (`https://hope.asianfertilityfoundation.org`), A. Vercel Environment Variables (Production), B. MongoDB Atlas Hardening, C. One-Time Index Sync Command (Before Go-Live), D. 5 Post-Deploy Live Smoke Checks, HOPE by AFF — Final Pre-Deployment Security Audit Report

### Community 64 - "progress.ts"
Cohesion: 0.38
Nodes (6): calculateStudentProgress(), ELIGIBILITY_THRESHOLDS, emptyCounts(), safePercent(), ScheduleLite, StatusCounts

### Community 66 - "HOPE by AFF — Phase 4 Security Audit Report (Second Pass)"
Cohesion: 0.50
Nodes (3): 3. Pre-Launch Checklist / Policy Reminders, 4. Overall Verdict, HOPE by AFF — Phase 4 Security Audit Report (Second Pass)

### Community 67 - "HOPE by AFF — Phase 6 Security Audit Report (Second Pass)"
Cohesion: 0.50
Nodes (3): 2. New / Remaining Caveats (No Critical, High, or Medium Issues), 3. Overall Verdict, HOPE by AFF — Phase 6 Security Audit Report (Second Pass)

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `requireAdmin`, `Orientation`, `session.ts`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `student/service.ts`, `Button`, `policy/page.tsx`, `batches/service.ts`, `enrollments.ts`, `types.ts`, `Pill`, `faq/page.tsx`, `Safeguarding.tsx`, `MissionAndGovernanceSection.tsx`, `EnrollmentForm.tsx`, `1. Findings — Confirmation (After Slice A–C & N1–N4 Fixes)`, `app/page.tsx`, `CertificateVerifyClient.tsx`, `formatDateTimeDDMMYYYY`, `StaggerItem`, `react`, `formatApiError.ts`, `StudentNav`, `StudentCertificatesClient.tsx`?**
  _High betweenness centrality (0.206) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `rateLimit()` (e.g. with `✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD)` and `✅ Phase 4 — Manual Attendance ও Progress Tracking Engine`) actually correct?**
  _`rateLimit()` has 10 INFERRED edges - model-reasoned connections that need verification._
- **Should `Dependencies & Loading Screen` be split into smaller, more focused modules?**
  _Cohesion score 0.07862903225806452 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `Curriculum`, `Orientation`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `attendance/service.ts`, `Button`, `StaggerItem.tsx`, `policy/page.tsx`, `StaggerItem.tsx`, `notices/service.ts`, `Pill`, `faq/page.tsx`, `Safeguarding.tsx`, `MissionAndGovernanceSection.tsx`, `EnrollmentForm.tsx`, `app/page.tsx`, `CertificateVerifyClient.tsx`, `formatDateTimeDDMMYYYY`, `schedules/service.ts`, `StaggerItem`, `formatApiError.ts`, `StudentNav`, `StudentCertificatesClient.tsx`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `requireAdmin()` (e.g. with `✅ Phase 2 — Admin Enrollment Queue, Atomic Approval ও Student Provisioning` and `✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD)`) actually correct?**
  _`requireAdmin()` has 11 INFERRED edges - model-reasoned connections that need verification._
- **Should `App Layout, Navbar & API` be split into smaller, more focused modules?**
  _Cohesion score 0.11857707509881422 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `App Layout, Navbar & API`, `Curriculum`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `1. Required Reasoning & Calculations (Show Your Work First)`, `attendance/service.ts`, `policy/page.tsx`, `formatApiError`, `PricingCard`, `notices/service.ts`, `faq/page.tsx`, `EnrollmentForm.tsx`, `app/page.tsx`, `CertificateVerifyClient.tsx`, `formatDateTimeDDMMYYYY`, `schedules/service.ts`, `react`, `AdminAttendanceClient`, `StudentNav`, `StudentCertificatesClient.tsx`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._