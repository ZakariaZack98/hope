# Graph Report - hope  (2026-12-28)

## Corpus Check
- 172 files · ~124,995 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .avif 11, (none) 2, .ini 1)

## Summary
- 1224 nodes · 2748 edges · 61 communities (54 shown, 7 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d4673c5d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Dependencies & Loading Screen
- App Layout, Navbar & API
- 1. Pre-Execution Reasoning & Calculations
- Programme
- TypeScript Configuration
- enrollments/service.ts
- Curriculum
- Orientation
- next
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
- Button.tsx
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
- rateLimit
- SectionStage.tsx
- formatApiError
- PricingCard
- notices/service.ts
- EnrollmentDocument
- types.ts
- 4. MongoDB Collections & Data Model
- indexes.ts
- 4. MongoDB Collections & Data Model
- EnrollmentForm.tsx
- faq/page.tsx
- Safeguarding.tsx
- MissionAndGovernanceSection.tsx
- StudentFormSections.tsx
- EnrollmentForm.tsx
- AdminEnrollmentsClient.tsx
- Footer.tsx
- Button
- 1. Pre-Execution Reasoning & Calculations
- schedules/service.ts
- StaggerItem
- react
- formatApiError.ts
- AdminAttendanceClient.tsx
- StudentSchedulesClient.tsx
- notifier.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 73 edges
2. `rateLimit()` - 67 edges
3. `react` - 57 edges
4. `requireAdmin()` - 48 edges
5. `Button()` - 47 edges
6. `Pill()` - 45 edges
7. `formatApiError()` - 42 edges
8. `connectMongo()` - 41 edges
9. `getSessionUser()` - 37 edges
10. `hasValidOrigin()` - 32 edges

## Surprising Connections (you probably didn't know these)
- `প্রি-ফেজ-৩ সিকিউরিটি ফিক্স (সম্পন্ন)` --references--> `hasValidOrigin()`  [INFERRED]
  docs/PROGRESS_BN.md → lib/admin/enrollments.ts
- `6. Phased Implementation Roadmap (For Antigravity Planning)` --references--> `MongoEnrollmentRepository`  [INFERRED]
  HOPE_BACKEND_BLUEPRINT.md → lib/enrollments/mongoRepository.ts
- `6. Phased Implementation Roadmap (For Antigravity Planning)` --references--> `MongoEnrollmentRepository`  [INFERRED]
  hope_by_aff_backend_feature_blueprint.md → lib/enrollments/mongoRepository.ts
- `1.3 Layer & Stacking Contract (`z-index` Table)` --references--> `HomepageBackdrop()`  [INFERRED]
  docs/plans/hope-programme-tablet-plan.md → components/HomepageBackdrop.tsx
- `2. Explicit Forbidden List` --references--> `SafeguardingCard()`  [INFERRED]
  docs/plans/hope-safeguarding-mobile-plan.md → components/Safeguarding.tsx

## Import Cycles
- 2-file cycle: `lib/enrollments/inMemoryRepository.ts -> lib/enrollments/repository.ts -> lib/enrollments/inMemoryRepository.ts`

## Communities (61 total, 7 thin omitted)

### Community 0 - "Dependencies & Loading Screen"
Cohesion: 0.08
Nodes (32): dependencies, framer-motion@^15.0.3, mongoose@^9.13.6, next@^16.5.3, react@^19.3.1, react-dom@^19.3.1, zod@^4.6.7, devDependencies (+24 more)

### Community 1 - "App Layout, Navbar & API"
Cohesion: 0.08
Nodes (24): jakarta, metadata, playfair, RootLayout(), Navbar(), NavbarLogo(), NAV_ITEMS, NavbarNav() (+16 more)

### Community 2 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.18
Nodes (10): 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Vertical Connector Rail & Node Alignment (`block md:hidden`), 1.3 Card Component Anatomy & Overhanging Badge Contract at `390px`, 1.4 Layer & Stacking Contract (`z-index` Table), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Forbidden List, 4. Worker Handoff Block, Budget Table at `390×844` (`100svh = 844px`) (+2 more)

### Community 3 - "Programme"
Cohesion: 0.06
Nodes (35): Programme(), 1.1 Explicit User Requirement — No Side Lines or Dots on Mobile, 1.2 Viewport Budget Math (`390×844`, `360×800`, and `430×932`), 1.3 Typography Scale & Line-Break Audit at `390px`, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `sm` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess) (+27 more)

### Community 4 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "enrollments/service.ts"
Cohesion: 0.29
Nodes (13): extractFirstName(), generateConsentToken(), generateObjectIdHex(), hashConsentToken(), normalizePhone(), PublicConsentStatusDto, toPublicConsentStatusDto(), verifyConsentToken() (+5 more)

### Community 6 - "Curriculum"
Cohesion: 0.08
Nodes (32): ArrowRightIcon(), BookStethoscopeIcon(), bottomReveal, Curriculum(), GraduationCapIcon(), MedicalKitIcon(), textReveal, CurriculumCard() (+24 more)

### Community 7 - "Orientation"
Cohesion: 0.08
Nodes (30): ArrowRightIcon(), DoctorProfile, DOCTORS, Orientation(), SESSION_HIGHLIGHTS, SparkleIcon(), 2. Explicit Forbidden List, 3. Micro-Tasks (Execute Strictly in Order) (+22 more)

### Community 8 - "next"
Cohesion: 0.06
Nodes (55): AdminAttendancePage(), AdminBatchesPage(), AdminEnrollmentsPage(), AdminNoticesPage(), AdminIndexPage(), AdminProgressPage(), AdminSchedulesPage(), POST() (+47 more)

### Community 9 - "Hero.tsx"
Cohesion: 0.15
Nodes (23): Home(), HOMEPAGE_SECTIONS, FeesAndSeats(), SPONSORED_FEATURES, STANDARD_FEATURES, ArrowRightIcon(), BadgeSparkleIcon(), floatPill (+15 more)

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
Cohesion: 0.16
Nodes (23): GET(), GET(), GET(), GET(), GET(), ✅ Phase 5 — Student Dashboard ও Profile (Batch-Scoped, Zero-IDOR), createScheduleSchema, isAllowedMeetingUrl() (+15 more)

### Community 20 - "HOPE by AFF: Full Curriculum"
Cohesion: 0.15
Nodes (12): 12 Online Theory Classes, 4 Offline Practical Trainings, Compulsory Medical Camp Volunteering, Health Ambassador Certification & Support, HOPE by AFF: Full Curriculum, How Each 45-Minute Online Class Runs, Practical 1: Basic First Aid, Practical 2: CPR and Emergency Response (+4 more)

### Community 21 - "attendance/service.ts"
Cohesion: 0.11
Nodes (27): ✅ Phase 4 — Manual Attendance ও Progress Tracking Engine, ATTENDANCE_STATUS_VALUES, AttendanceModel, AttendanceSchema, AttendanceStatus, IAttendance, AttendanceLite, calculateStudentProgress() (+19 more)

### Community 22 - "Button.tsx"
Cohesion: 0.25
Nodes (7): ButtonProps, ButtonShape, ButtonSize, ButtonVariant, SHAPE_CLASSES, SIZE_CLASSES, VARIANT_CLASSES

### Community 23 - "StaggerItem.tsx"
Cohesion: 0.12
Nodes (10): JOURNEY_PARTS, JourneyPart, SparkleIcon(), EASE_ENTER, EASE_EXIT, PRESET_STATES, StaggerItemProps, StaggerPreset (+2 more)

### Community 24 - "HomepageBackdrop.tsx"
Cohesion: 0.12
Nodes (16): 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit, 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, Budget Check at `834×1194` (`100svh = 1194px`) (+8 more)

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
Cohesion: 0.13
Nodes (20): STATUS_BADGE, BATCH_STATUS_VALUES, BatchModel, BatchSchema, BatchStatus, IBatch, assignStudentSchema, BATCH_PROJECTION (+12 more)

### Community 34 - "rateLimit"
Cohesion: 0.05
Nodes (98): GET(), idSchema, POST(), GET(), PATCH(), RouteContext, POST(), RouteContext (+90 more)

### Community 35 - "SectionStage.tsx"
Cohesion: 0.15
Nodes (12): BlobState, HomepageBackdrop(), HomepageBackdropProps, SECTION_THEMES, SectionTheme, SectionStage(), SectionStageProps, StageContext (+4 more)

### Community 36 - "formatApiError"
Cohesion: 0.16
Nodes (16): AdminBatchesClient(), handleAssign(), handleCreate(), handleRemove(), handleStatusChange(), AdminNoticesClient(), handleCreate(), handlePatch() (+8 more)

### Community 37 - "PricingCard"
Cohesion: 0.05
Nodes (39): PricingCard(), 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Card Anatomy, Illustration Scaling & CTA Fit at `375px` / `390px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess) (+31 more)

### Community 38 - "notices/service.ts"
Cohesion: 0.19
Nodes (15): INotice, NOTICE_PRIORITY_VALUES, NOTICE_SCOPE_VALUES, NoticeModel, NoticePriority, NoticeSchema, NoticeScope, createNoticeSchema (+7 more)

### Community 39 - "EnrollmentDocument"
Cohesion: 0.10
Nodes (19): HOPE by AFF — ব্যাকেন্ড প্রগ্রেস ট্র্যাকার, ✅ Phase 0 — এনরলমেন্ট সিকিউরিটি হার্ডেনিং ও MongoDB মাইগ্রেশন, ✅ Phase 1 — Authentication, Sessions, RBAC ও First-Login Password Change, ✅ Phase 2 — Admin Enrollment Queue, Atomic Approval ও Student Provisioning, প্রি-ফেজ-৩ সিকিউরিটি ফিক্স ও অনুমোদিত নিয়মাবলী, প্রি-ফেজ-৩ সিকিউরিটি ফিক্স (সম্পন্ন), পরবর্তী করণীয় (Phase 6), ব্লুপ্রিন্ট বনাম বাস্তব কোডের সামঞ্জস্য নোট (+11 more)

### Community 40 - "types.ts"
Cohesion: 0.14
Nodes (12): AdminEnrollmentDetail, AdminEnrollmentListItem, AccompanyingPreference, ConsultationSupportSubdocument, EmergencyContactSubdocument, EnrollmentAuditEvent, EnrollmentStatus, GuardianConsentSubdocument (+4 more)

### Community 41 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 43 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 44 - "EnrollmentForm.tsx"
Cohesion: 0.16
Nodes (18): GET(), RouteContext, POST(), RouteContext, POST(), handleSubmit(), calculateAgeFromDob(), consentDateSchema (+10 more)

### Community 45 - "faq/page.tsx"
Cohesion: 0.24
Nodes (9): FaqHandbookPage(), GENERAL_FAQS, HANDBOOK_CHECKLIST, metadata, QUICK_FACTS, SAFETY_FAQS, FaqAccordion(), FaqAccordionProps (+1 more)

### Community 46 - "Safeguarding.tsx"
Cohesion: 0.10
Nodes (26): ANIMATION_CONFIGS, ArrowRightIcon(), FivePointStar(), FourPointSparkle(), HeartHandsEmblem(), LEFT_PILLARS, ORDER_CLASSES, PillarData (+18 more)

### Community 47 - "MissionAndGovernanceSection.tsx"
Cohesion: 0.15
Nodes (18): ChevronIcon(), DirectorsCarousel(), DirectorsCarouselProps, ArrowRightIcon(), CommitmentIcon(), DownloadIcon(), GOVERNANCE_COMMITMENTS, GOVERNANCE_DIRECTORS (+10 more)

### Community 48 - "StudentFormSections.tsx"
Cohesion: 0.11
Nodes (18): ConsentPage(), ConsentPageProps, GuardianConsentForm(), GuardianConsentFormProps, autoFormatDDMMYYYY(), bangladeshiDatePlaceholder, bangladeshiPhonePlaceholders, DatePickerInput() (+10 more)

### Community 49 - "EnrollmentForm.tsx"
Cohesion: 0.24
Nodes (10): EnrollmentConfirmation(), EnrollmentConfirmationProps, EnrollmentForm(), clearFieldError(), handleDobValueChange(), EnrollmentFormProps, formatTodayDDMMYYYY(), FormSection() (+2 more)

### Community 50 - "AdminEnrollmentsClient.tsx"
Cohesion: 0.23
Nodes (10): AdminEnrollmentsClient(), handleApprove(), handleDeactivate(), handleStatusUpdate(), openDetail(), CONSENT_LABELS, fmtDate(), STATUS_BADGE (+2 more)

### Community 51 - "Footer.tsx"
Cohesion: 0.29
Nodes (7): Footer(), GlowingHopeLogo(), PROGRAMME_LINKS, SAFETY_LINKS, SOCIAL_LINKS, WarningIcon(), SubscribeForm()

### Community 52 - "Button"
Cohesion: 0.28
Nodes (10): AdminProgressClient(), ATT_BADGE, formatDateDDMMYYYY(), formatDateTimeDDMMYYYY(), StudentNoticesClient(), StudentProfileClient(), handleLogout(), ATT_BADGE (+2 more)

### Community 53 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.22
Nodes (9): 1.1 Pre-Existing Bug Found During Audit, 1.2 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.3 WCAG Contrast Audit (`#FFFCFD` / `#FFF8F9` Card Surface), 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Table at `390×844` (`100svh = 844px`), Hard Legibility Floor Verification at `390px` (+1 more)

### Community 54 - "schedules/service.ts"
Cohesion: 0.19
Nodes (18): STATUS_BADGE, ClassScheduleModel, ClassScheduleSchema, IClassSchedule, MEETING_PLATFORM_VALUES, MeetingPlatform, SCHEDULE_STATUS_VALUES, SCHEDULE_TYPE_VALUES (+10 more)

### Community 55 - "StaggerItem"
Cohesion: 0.29
Nodes (9): ArrowRightIcon(), BenefitIcon(), BenefitIconName, BenefitItem, BENEFITS_ITEMS, ClipboardIcon(), COMPLETION_REQUIREMENTS, SparkleIcon() (+1 more)

### Community 56 - "react"
Cohesion: 0.22
Nodes (9): ChangePasswordPage(), metadata, LoginPage(), metadata, ChangePasswordForm(), getSafeRedirectPath(), LoginForm(), handleSubmit() (+1 more)

### Community 57 - "formatApiError.ts"
Cohesion: 0.33
Nodes (4): formatFieldLabel(), KNOWN_ERROR_MESSAGES, isSafeMeetingHref(), StudentDashboardClient()

### Community 58 - "AdminAttendanceClient.tsx"
Cohesion: 0.33
Nodes (4): AdminAttendanceClient(), handleSave(), STATUS_OPTIONS, STATUS_STYLE

### Community 62 - "notifier.ts"
Cohesion: 0.48
Nodes (4): ConsentLinkNotifier, getConsentLinkNotifier(), MockConsentLinkNotifier, WhatsappDeliveryStatus

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `Orientation`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `student/service.ts`, `Button.tsx`, `policy/page.tsx`, `rateLimit`, `EnrollmentForm.tsx`, `faq/page.tsx`, `Safeguarding.tsx`, `MissionAndGovernanceSection.tsx`, `StudentFormSections.tsx`, `EnrollmentForm.tsx`, `Footer.tsx`, `Button`, `StaggerItem`, `react`, `formatApiError.ts`?**
  _High betweenness centrality (0.199) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `rateLimit()` (e.g. with `✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD)` and `✅ Phase 4 — Manual Attendance ও Progress Tracking Engine`) actually correct?**
  _`rateLimit()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Should `Dependencies & Loading Screen` be split into smaller, more focused modules?**
  _Cohesion score 0.07765151515151515 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `Curriculum`, `Orientation`, `next`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `Button.tsx`, `StaggerItem.tsx`, `policy/page.tsx`, `batches/service.ts`, `SectionStage.tsx`, `notices/service.ts`, `faq/page.tsx`, `Safeguarding.tsx`, `MissionAndGovernanceSection.tsx`, `StudentFormSections.tsx`, `EnrollmentForm.tsx`, `AdminEnrollmentsClient.tsx`, `Footer.tsx`, `Button`, `schedules/service.ts`, `StaggerItem`, `formatApiError.ts`, `AdminAttendanceClient.tsx`, `StudentSchedulesClient.tsx`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `requireAdmin()` (e.g. with `✅ Phase 2 — Admin Enrollment Queue, Atomic Approval ও Student Provisioning` and `✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD)`) actually correct?**
  _`requireAdmin()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Should `App Layout, Navbar & API` be split into smaller, more focused modules?**
  _Cohesion score 0.07661290322580645 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `App Layout, Navbar & API`, `Curriculum`, `next`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `1. Required Reasoning & Calculations (Show Your Work First)`, `Button.tsx`, `policy/page.tsx`, `batches/service.ts`, `formatApiError`, `PricingCard`, `notices/service.ts`, `faq/page.tsx`, `StudentFormSections.tsx`, `EnrollmentForm.tsx`, `AdminEnrollmentsClient.tsx`, `schedules/service.ts`, `react`, `AdminAttendanceClient.tsx`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._