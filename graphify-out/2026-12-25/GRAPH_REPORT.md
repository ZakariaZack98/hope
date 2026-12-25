# Graph Report - hope  (2026-12-23)

## Corpus Check
- Corpus is ~31,474 words - fits in a single context window. You may not need a graph.

## Summary
- 190 nodes · 345 edges · 13 communities (10 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Dependencies & Loading Screen
- App Layout, Navbar & API
- Safeguarding Section
- Homepage & Orientation Section
- TypeScript Configuration
- Fees, Seats & Pricing UI
- Curriculum Section
- Footer & Subscribe Form
- Scroll Backdrop & Stage
- Hero Section

## God Nodes (most connected - your core abstractions)
1. `react` - 20 edges
2. `compilerOptions` - 16 edges
3. `StaggerItem()` - 15 edges
4. `SnapSection()` - 14 edges
5. `next` - 13 edges
6. `Curriculum()` - 11 edges
7. `Hero()` - 11 edges
8. `Safeguarding()` - 10 edges
9. `motion` - 10 edges
10. `useStage()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `RootLayout()` --calls--> `Navbar()`  [EXTRACTED]
  app/layout.tsx → components/Navbar.tsx
- `Home()` --calls--> `Curriculum()`  [EXTRACTED]
  app/page.tsx → components/Curriculum.tsx
- `Home()` --calls--> `FeesAndSeats()`  [EXTRACTED]
  app/page.tsx → components/FeesAndSeats.tsx
- `Home()` --calls--> `Hero()`  [EXTRACTED]
  app/page.tsx → components/Hero.tsx
- `Home()` --calls--> `Safeguarding()`  [EXTRACTED]
  app/page.tsx → components/Safeguarding.tsx

## Import Cycles
- None detected.

## Communities (13 total, 3 thin omitted)

### Community 0 - "Dependencies & Loading Screen"
Cohesion: 0.07
Nodes (32): dependencies, framer-motion@^15.0.3, motion@^15.0.3, next@^16.5.3, react@^19.3.1, react-dom@^19.3.1, devDependencies, autoprefixer@^10.7.1 (+24 more)

### Community 1 - "App Layout, Navbar & API"
Cohesion: 0.10
Nodes (18): jakarta, metadata, playfair, RootLayout(), Navbar(), NAV_ITEMS, NavbarNav(), NavItem (+10 more)

### Community 2 - "Safeguarding Section"
Cohesion: 0.15
Nodes (20): ANIMATION_CONFIGS, ArrowRightIcon(), FivePointStar(), FourPointSparkle(), HeartHandsEmblem(), LEFT_PILLARS, PillarData, RIGHT_PILLARS (+12 more)

### Community 3 - "Homepage & Orientation Section"
Cohesion: 0.16
Nodes (14): Home(), HOMEPAGE_SECTIONS, ArrowRightIcon(), DoctorProfile, DOCTORS, Orientation(), SESSION_HIGHLIGHTS, SparkleIcon() (+6 more)

### Community 4 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "Fees, Seats & Pricing UI"
Cohesion: 0.21
Nodes (12): FeesAndSeats(), SPONSORED_FEATURES, STANDARD_FEATURES, PricingCard(), PricingCardProps, PricingFeature, Pill(), PillProps (+4 more)

### Community 6 - "Curriculum Section"
Cohesion: 0.21
Nodes (10): ArrowRightIcon(), BookStethoscopeIcon(), bottomReveal, Curriculum(), GraduationCapIcon(), MedicalKitIcon(), textReveal, CurriculumCard() (+2 more)

### Community 7 - "Footer & Subscribe Form"
Cohesion: 0.27
Nodes (8): Footer(), GlowingHopeLogo(), PROGRAMME_LINKS, SAFETY_LINKS, SOCIAL_LINKS, WarningIcon(), SubscribeForm(), react

### Community 8 - "Scroll Backdrop & Stage"
Cohesion: 0.20
Nodes (9): BlobState, HomepageBackdrop(), HomepageBackdropProps, SECTION_THEMES, SectionTheme, SectionStageProps, StageContext, StageContextValue (+1 more)

### Community 9 - "Hero Section"
Cohesion: 0.31
Nodes (8): ArrowRightIcon(), BadgeSparkleIcon(), floatPill, floatPillRight, floatRect, floatSlow, HeadlineSparkleIcon(), Hero()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Footer & Subscribe Form` to `Dependencies & Loading Screen`, `App Layout, Navbar & API`, `Safeguarding Section`, `Homepage & Orientation Section`, `Fees, Seats & Pricing UI`, `Curriculum Section`, `Scroll Backdrop & Stage`, `Hero Section`?**
  _High betweenness centrality (0.246) - this node is a cross-community bridge._
- **Should `Dependencies & Loading Screen` be split into smaller, more focused modules?**
  _Cohesion score 0.07394957983193277 - nodes in this community are weakly interconnected._
- **Why does `next` connect `App Layout, Navbar & API` to `Dependencies & Loading Screen`, `Safeguarding Section`, `Homepage & Orientation Section`, `Fees, Seats & Pricing UI`, `Footer & Subscribe Form`, `Hero Section`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **Should `App Layout, Navbar & API` be split into smaller, more focused modules?**
  _Cohesion score 0.10461538461538461 - nodes in this community are weakly interconnected._
- **Why does `motion` connect `Dependencies & Loading Screen` to `App Layout, Navbar & API`, `Safeguarding Section`, `Homepage & Orientation Section`, `Curriculum Section`, `Scroll Backdrop & Stage`, `Hero Section`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `TypeScript Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._