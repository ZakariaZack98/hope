# Graph Report - hope  (2026-12-28)

## Corpus Check
- 153 files · ~118,192 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .avif 11, (none) 2, .ini 1)

## Summary
- 1158 nodes · 2439 edges · 65 communities (59 shown, 6 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 148 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0be33480`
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
- StaggerItem.tsx
- enrollments.ts
- app/page.tsx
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
- 4. Micro-Tasks (Execute Strictly in Order)
- 4. Micro-Tasks (Execute Strictly in Order)
- Button
- 1. Pre-Execution Reasoning & Calculations
- 1. Findings — Confirmation (After Slice A–C & N1–N4 Fixes)
- StaggerItem
- LoginForm.tsx
- 4. Micro-Tasks (Execute Strictly in Order)
- 1. Pre-Execution Reasoning & Calculations
- 1. Pre-Execution Reasoning & Calculations
- ChangePasswordForm.tsx
- MongoEnrollmentRepository
- notifier.ts
- next
- CurriculumCard

## God Nodes (most connected - your core abstractions)
1. `next` - 60 edges
2. `rateLimit()` - 56 edges
3. `react` - 51 edges
4. `requireAdmin()` - 48 edges
5. `Button()` - 43 edges
6. `connectMongo()` - 36 edges
7. `Pill()` - 35 edges
8. `hasValidOrigin()` - 32 edges
9. `formatApiError()` - 29 edges
10. `getSessionUser()` - 25 edges

## Surprising Connections (you probably didn't know these)
- `প্রি-ফেজ-৩ সিকিউরিটি ফিক্স (সম্পন্ন)` --references--> `hasValidOrigin()`  [INFERRED]
  docs/PROGRESS_BN.md → lib/admin/enrollments.ts
- `3. Pre-Launch Checklist / Policy Reminders` --references--> `rateLimit()`  [INFERRED]
  security_audit_reports/phase-4-audit-report.md → lib/enrollments/ratelimit.ts
- `6. Phased Implementation Roadmap (For Antigravity Planning)` --references--> `MongoEnrollmentRepository`  [INFERRED]
  HOPE_BACKEND_BLUEPRINT.md → lib/enrollments/mongoRepository.ts
- `6. Phased Implementation Roadmap (For Antigravity Planning)` --references--> `MongoEnrollmentRepository`  [INFERRED]
  hope_by_aff_backend_feature_blueprint.md → lib/enrollments/mongoRepository.ts
- `1.3 Layer & Stacking Contract (`z-index` Table)` --references--> `HomepageBackdrop()`  [INFERRED]
  docs/plans/hope-programme-tablet-plan.md → components/HomepageBackdrop.tsx

## Import Cycles
- 2-file cycle: `lib/enrollments/inMemoryRepository.ts -> lib/enrollments/repository.ts -> lib/enrollments/inMemoryRepository.ts`

## Communities (65 total, 6 thin omitted)

### Community 0 - "Dependencies & Loading Screen"
Cohesion: 0.08
Nodes (32): dependencies, framer-motion@^15.0.3, mongoose@^9.13.6, next@^16.5.3, react@^19.3.1, react-dom@^19.3.1, zod@^4.6.7, devDependencies (+24 more)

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

### Community 5 - "enrollments/service.ts"
Cohesion: 0.22
Nodes (14): GET(), RouteContext, extractFirstName(), generateConsentToken(), generateObjectIdHex(), hashConsentToken(), normalizePhone(), toPublicConsentStatusDto() (+6 more)

### Community 6 - "Curriculum"
Cohesion: 0.29
Nodes (7): ArrowRightIcon(), BookStethoscopeIcon(), bottomReveal, Curriculum(), GraduationCapIcon(), MedicalKitIcon(), textReveal

### Community 7 - "Orientation"
Cohesion: 0.05
Nodes (46): Footer(), GlowingHopeLogo(), PROGRAMME_LINKS, SAFETY_LINKS, SOCIAL_LINKS, WarningIcon(), ArrowRightIcon(), DoctorProfile (+38 more)

### Community 8 - "Pill"
Cohesion: 0.05
Nodes (66): AdminAttendancePage(), AdminBatchesPage(), AdminEnrollmentsPage(), AdminNoticesPage(), AdminIndexPage(), AdminProgressPage(), AdminSchedulesPage(), GET() (+58 more)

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
Cohesion: 0.20
Nodes (17): POST(), POST(), hashPassword(), scryptAsync, verifyPassword(), changePasswordSchema, loginSchema, getSessionCookieOptions() (+9 more)

### Community 20 - "HOPE by AFF: Full Curriculum"
Cohesion: 0.15
Nodes (12): 12 Online Theory Classes, 4 Offline Practical Trainings, Compulsory Medical Camp Volunteering, Health Ambassador Certification & Support, HOPE by AFF: Full Curriculum, How Each 45-Minute Online Class Runs, Practical 1: Basic First Aid, Practical 2: CPR and Emergency Response (+4 more)

### Community 21 - "attendance/service.ts"
Cohesion: 0.07
Nodes (43): HOPE by AFF — ব্যাকেন্ড প্রগ্রেস ট্র্যাকার, ✅ Phase 0 — এনরলমেন্ট সিকিউরিটি হার্ডেনিং ও MongoDB মাইগ্রেশন, ✅ Phase 1 — Authentication, Sessions, RBAC ও First-Login Password Change, ✅ Phase 2 — Admin Enrollment Queue, Atomic Approval ও Student Provisioning, ✅ Phase 4 — Manual Attendance ও Progress Tracking Engine, প্রি-ফেজ-৩ সিকিউরিটি ফিক্স ও অনুমোদিত নিয়মাবলী, প্রি-ফেজ-৩ সিকিউরিটি ফিক্স (সম্পন্ন), পরবর্তী করণীয় (Phase 5) (+35 more)

### Community 22 - "Button.tsx"
Cohesion: 0.18
Nodes (9): PricingCardProps, PricingFeature, ButtonProps, ButtonShape, ButtonSize, ButtonVariant, SHAPE_CLASSES, SIZE_CLASSES (+1 more)

### Community 23 - "StaggerItem.tsx"
Cohesion: 0.14
Nodes (9): BlobState, HomepageBackdropProps, SECTION_THEMES, SectionTheme, JOURNEY_PARTS, JourneyPart, SparkleIcon(), motion@^15.0.3 (+1 more)

### Community 24 - "HomepageBackdrop.tsx"
Cohesion: 0.14
Nodes (13): HomepageBackdrop(), 1.1 Viewport Budget Math (`768×1024` and `834×1194`), 1.2 Typography Scale & Line-Break Audit, 1.3 Layer & Stacking Contract (`z-index` Table), 1.4 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List (+5 more)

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

### Community 29 - "policy/page.tsx"
Cohesion: 0.17
Nodes (13): metadata, PolicyPage(), renderPillarIcon(), CAMP_RULES, CampRules, HelplineItem, HELPLINES, POLICY_SECTIONS (+5 more)

### Community 30 - "AGENTS.md"
Cohesion: 0.50
Nodes (3): Next.js upgrade reminders, Project Rules (12-Week Fertility Literacy Program), This is NOT the Next.js you know

### Community 33 - "batches/service.ts"
Cohesion: 0.13
Nodes (24): GET(), PATCH(), RouteContext, GET(), BATCH_STATUS_VALUES, BatchModel, BatchSchema, IBatch (+16 more)

### Community 34 - "rateLimit"
Cohesion: 0.11
Nodes (38): GET(), idSchema, POST(), POST(), RouteContext, DELETE(), RouteContext, GET() (+30 more)

### Community 35 - "StaggerItem.tsx"
Cohesion: 0.13
Nodes (17): MissionReveal(), MissionRevealProps, SafeguardingCard(), SectionStageProps, StageContext, StageContextValue, StagePhase, useStage() (+9 more)

### Community 36 - "enrollments.ts"
Cohesion: 0.12
Nodes (24): GET(), PATCH(), RouteContext, GET(), AdminLinkedUserSummary, adminListQuerySchema, adminUpdateEnrollmentSchema, approveAndProvisionEnrollment() (+16 more)

### Community 37 - "app/page.tsx"
Cohesion: 0.12
Nodes (22): Home(), HOMEPAGE_SECTIONS, FeesAndSeats(), SPONSORED_FEATURES, STANDARD_FEATURES, PricingCard(), SectionStage(), SnapSection() (+14 more)

### Community 38 - "notices/service.ts"
Cohesion: 0.22
Nodes (13): INotice, NOTICE_PRIORITY_VALUES, NOTICE_SCOPE_VALUES, NoticeModel, NoticePriority, NoticeSchema, NoticeScope, createNoticeSchema (+5 more)

### Community 39 - "EnrollmentDocument"
Cohesion: 0.21
Nodes (7): getInMemoryEnrollmentRepository(), InMemoryEnrollmentRepository, getMongoEnrollmentRepository(), MongoEnrollmentDoc, EnrollmentRepository, getEnrollmentRepository(), EnrollmentDocument

### Community 40 - "types.ts"
Cohesion: 0.13
Nodes (14): AdminEnrollmentDetail, AdminEnrollmentListItem, PublicConsentStatusDto, AccompanyingPreference, ClassGrade, ConsultationSupportSubdocument, EmergencyContactSubdocument, EnrollmentAuditEvent (+6 more)

### Community 41 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 43 - "4. MongoDB Collections & Data Model"
Cohesion: 0.10
Nodes (19): 1. Tech Stack & Core Architectural Principles, 2. Domain Rules & Curriculum Source of Truth, 3. Safeguarding, Privacy & Security Mandates, 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB), 4.2 `users`, 4.3 `batches`, 4.4 `classSchedules`, 4.5 `notices` (+11 more)

### Community 44 - "EnrollmentForm.tsx"
Cohesion: 0.19
Nodes (17): POST(), RouteContext, POST(), clearFieldError(), handleDobValueChange(), handleSubmit(), calculateAgeFromDob(), consentDateSchema (+9 more)

### Community 45 - "faq/page.tsx"
Cohesion: 0.24
Nodes (9): FaqHandbookPage(), GENERAL_FAQS, HANDBOOK_CHECKLIST, metadata, QUICK_FACTS, SAFETY_FAQS, FaqAccordion(), FaqAccordionProps (+1 more)

### Community 46 - "Safeguarding.tsx"
Cohesion: 0.10
Nodes (24): ANIMATION_CONFIGS, ArrowRightIcon(), FivePointStar(), FourPointSparkle(), HeartHandsEmblem(), LEFT_PILLARS, ORDER_CLASSES, PillarData (+16 more)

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
Cohesion: 0.18
Nodes (10): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, HOPE Curriculum — Tablet (`md`) Implementation Plan, Task 1 — Update `components/CurriculumCard.tsx` for Horizontal Tablet (`md:`) Layout (Single DOM), Task 2 — Update `SnapSection`, Header & Grid Classes in `components/Curriculum.tsx`, Task 3 — Add Tablet Vertical Colored Dot-and-Arrow Connector Rail in `components/Curriculum.tsx` (+2 more)

### Community 51 - "4. Micro-Tasks (Execute Strictly in Order)"
Cohesion: 0.20
Nodes (9): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, HOPE Curriculum — Smartphone (`base` / `< 768px`) Implementation Plan, Task 2 — Update Section Padding, Header & Grid Classes in `components/Curriculum.tsx`, Task 3 — Make Vertical Colored Connector Rail Visible on Mobile & Tablet (`flex lg:hidden`), Task 4 — Compact Mobile Footer CTA & Hide PDF/Certificate Below `lg:` (+1 more)

### Community 52 - "Button"
Cohesion: 0.31
Nodes (7): ConsentPage(), ConsentPageProps, GuardianConsentForm(), GuardianConsentFormProps, inputClassName, Button(), GuardianConsentResponse

### Community 53 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.22
Nodes (9): 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`), 1.2 2×2 Grid, Title Width & Badge Overhang Contract at `768px`, 1.3 Copy & Illustration Integrity Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, Budget Check at `834×1194` (iPad Air / Pro 11" portrait), Budget Table at `768×1024` (`100svh = 1024px`) (+1 more)

### Community 54 - "1. Findings — Confirmation (After Slice A–C & N1–N4 Fixes)"
Cohesion: 0.15
Nodes (21): PATCH(), RouteContext, GET(), POST(), isSafeMeetingHref(), isValidIsoDate(), canonicalizeMeetingUrl(), createSchedule() (+13 more)

### Community 55 - "StaggerItem"
Cohesion: 0.27
Nodes (10): ArrowRightIcon(), BenefitIcon(), BenefitIconName, BenefitItem, BENEFITS_ITEMS, ClipboardIcon(), COMPLETION_REQUIREMENTS, SparkleIcon() (+2 more)

### Community 56 - "LoginForm.tsx"
Cohesion: 0.43
Nodes (5): LoginPage(), metadata, getSafeRedirectPath(), LoginForm(), handleSubmit()

### Community 57 - "4. Micro-Tasks (Execute Strictly in Order)"
Cohesion: 0.20
Nodes (9): 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List, 4. Micro-Tasks (Execute Strictly in Order), 5. Handoff Prompt for Flash Worker, HOPE Curriculum — Tablet (`md`) Implementation Plan, Task 2 — Update `SnapSection`, Header & Grid Classes in `components/Curriculum.tsx`, Task 3 — Add Tablet Vertical Colored Dot-and-Arrow Connector Rail in `components/Curriculum.tsx`, Task 4 — Center Tablet Footer CTA & Hide PDF/Certificate Block on Tablet (`md:`) Only (+1 more)

### Community 58 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.15
Nodes (12): 1.1 Viewport & Height Budget Math (`390×844`, `414×896`, and `375×667`), 1.2 Card Anatomy, Illustration Scaling & CTA Fit at `375px` / `390px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List (+4 more)

### Community 59 - "1. Pre-Execution Reasoning & Calculations"
Cohesion: 0.15
Nodes (12): 1.1 Viewport & Height Budget Math (`768×1024` and `834×1194`), 1.2 Card Anatomy, Illustration Balance & CTA Audit at `768px`, 1.3 Typography & Tabular Numerals Audit, 1.4 Layer & Stacking Contract (`z-index` Table), 1.5 Breakpoint Diff Matrix (`base` / `md` / `lg`), 1. Pre-Execution Reasoning & Calculations, 2. Explicit Notes & Decision Gates (Do Not Guess), 3. Explicit Forbidden List (+4 more)

### Community 60 - "ChangePasswordForm.tsx"
Cohesion: 0.31
Nodes (4): ChangePasswordPage(), metadata, ChangePasswordForm(), react

### Community 61 - "MongoEnrollmentRepository"
Cohesion: 0.57
Nodes (3): MongoEnrollmentRepository, toDomainDoc(), toObjectId()

### Community 62 - "notifier.ts"
Cohesion: 0.48
Nodes (4): ConsentLinkNotifier, getConsentLinkNotifier(), MockConsentLinkNotifier, WhatsappDeliveryStatus

### Community 63 - "next"
Cohesion: 0.12
Nodes (18): GET(), idSchema, RouteContext, POST(), PublicUserDto, AUTH_SECURITY_HEADERS, base64UrlDecode(), base64UrlEncode() (+10 more)

### Community 64 - "CurriculumCard"
Cohesion: 0.33
Nodes (5): CurriculumCard(), CurriculumCardProps, THEME_STYLES, Task 1 — Update `components/CurriculumCard.tsx` for Mobile + Tablet Horizontal Card (Single DOM), Task 1 — Update `components/CurriculumCard.tsx` for Horizontal Tablet (`md:`) Layout (Single DOM)

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `enrollments/service.ts`, `Orientation`, `Pill`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `next`, `Button.tsx`, `policy/page.tsx`, `batches/service.ts`, `rateLimit`, `enrollments.ts`, `EnrollmentForm.tsx`, `faq/page.tsx`, `Safeguarding.tsx`, `MissionAndGovernanceSection.tsx`, `EnrollmentForm.tsx`, `Button`, `1. Findings — Confirmation (After Slice A–C & N1–N4 Fixes)`, `StaggerItem`, `LoginForm.tsx`, `ChangePasswordForm.tsx`?**
  _High betweenness centrality (0.198) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `rateLimit()` (e.g. with `✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD)` and `✅ Phase 4 — Manual Attendance ও Progress Tracking Engine`) actually correct?**
  _`rateLimit()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `Dependencies & Loading Screen` be split into smaller, more focused modules?**
  _Cohesion score 0.07765151515151515 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ChangePasswordForm.tsx` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `Curriculum`, `Orientation`, `Pill`, `Hero.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `Button.tsx`, `StaggerItem.tsx`, `policy/page.tsx`, `StaggerItem.tsx`, `app/page.tsx`, `notices/service.ts`, `faq/page.tsx`, `Safeguarding.tsx`, `MissionAndGovernanceSection.tsx`, `StudentFormSections.tsx`, `EnrollmentForm.tsx`, `Button`, `StaggerItem`, `LoginForm.tsx`, `CurriculumCard`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `requireAdmin()` (e.g. with `✅ Phase 2 — Admin Enrollment Queue, Atomic Approval ও Student Provisioning` and `✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD)`) actually correct?**
  _`requireAdmin()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Should `App Layout, Navbar & API` be split into smaller, more focused modules?**
  _Cohesion score 0.11857707509881422 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Button` to `App Layout, Navbar & API`, `app/page.tsx`, `notices/service.ts`, `Curriculum`, `Pill`, `Hero.tsx`, `faq/page.tsx`, `about/page.tsx`, `curriculum/page.tsx`, `1. Required Reasoning & Calculations (Show Your Work First)`, `EnrollmentForm.tsx`, `Button.tsx`, `LoginForm.tsx`, `ChangePasswordForm.tsx`, `policy/page.tsx`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._