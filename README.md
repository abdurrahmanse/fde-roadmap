# FDE Roadmap

> **From Junior Developer to Forward Deployed Frontend Engineer — in 60 focused days.**

A minimalist, creative, multi-page Next.js application that maps the day-by-day journey from junior software engineer to a confident **Frontend & Forward Deployed Engineer (FDE)**. Built with a modular monolith architecture, glassmorphism + gradient theming, dark/light mode switching, scroll-driven vertical roadmap animations, interactive dependency graphs, and 5-device responsive design.

[![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Radix UI](https://img.shields.io/badge/Radix_UI-Primitives-6366f1?style=flat-square)](https://www.radix-ui.com/)

---

## What is a Forward Deployed Engineer (FDE)?

A **Forward Deployed Engineer (FDE)** is a software engineer embedded directly alongside customers to turn ambiguous, real-world problems into shipped production software. Unlike traditional product engineers who stay purely inside internal roadmaps, or pre-sales engineers who only build demos, an FDE owns the full loop:

1. **Discover** — Sit with customers, cut through ambiguity, and frame the real problem worth solving.
2. **Build & Ship** — Design polished interfaces, integrate APIs and LLM workflows, and ship reliably in production.
3. **Feed Back** — Distill field learnings into reusable patterns and capabilities for the core product team.

---

## 10-Phase · 60-Day Curriculum

| # | Phase | Days | Level | Capstone Project |
|---|---|---|---|---|
| 01 | **Web Foundations** | Days 1–6 | Beginner | Responsive Personal Landing Page |
| 02 | **JavaScript Core** | Days 7–12 | Beginner | Vanilla JS Task Dashboard |
| 03 | **TypeScript** | Days 13–18 | Intermediate | Typed API Client SDK |
| 04 | **React Engineering** | Days 19–24 | Intermediate | Interactive Kanban Board |
| 05 | **Next.js & Full-Stack** | Days 25–30 | Intermediate | Multi-Page Product Dashboard |
| 06 | **Design Systems & UI Craft** | Days 31–36 | Intermediate | Glass Component Library |
| 07 | **Data, APIs & State** | Days 37–42 | Intermediate | Real-Time Analytics Console |
| 08 | **Testing & Quality** | Days 43–48 | Intermediate | Fully Tested Checkout Flow |
| 09 | **Performance & Production** | Days 49–54 | Advanced | Performance Budget Overhaul |
| 10 | **The FDE Craft** | Days 55–60 | Advanced | Customer-Ready AI Capstone |

---

## Pages & Features

| Route | Description |
|---|---|
| `/` | Landing page with luminous hero showcase, live momentum metrics strip, interactive asymmetric Bento Journey explorer, FDE overview teaser, and smart Continue CTA |
| `/roadmap` | Dual-mode roadmap explorer (URL-synced via `?view=graph`): switch via Radix Tabs between the **Bento Explorer** (track-filtered spatial grid) and the **Dependency Graph** (interactive React Flow graph with detail drawer) |
| `/phases/[slug]` | Dedicated page for each of the 10 phases with prerequisites, outcomes, bulk phase progress toggle, serpentine day-flow graph, topic-tagged day checklist (with confetti celebration), phase project, and curated resources |
| `/fde` | Breakdown of the Forward Deployed Engineer role: 3 core pillars, SWE vs FDE vs SE comparison, and Radix Accordion FAQ |
| `/progress` | Local progress dashboard with animated `NumberFlow` counters (progress %, days, hours), Recharts phase bar chart & FDE skill radar, summary copy, next-day shortcut, and Radix AlertDialog reset |

Additional capabilities:
- **Dark & Light Mode Switch** — Persisted in `localStorage` via Zustand (`fde-theme`) with semantic CSS variables across all surfaces, graphs, and charts.
- **Smart Continue CTA** — Dynamically adapts from `Start Day 1` to `Continue Day X` across the header, hero, and footer CTA based on your completed days.
- **Multi-Layer Gradient Backdrop** — Deep obsidian/indigo/violet aurora gradient in Dark mode and airy ice-blue/lavender/sky gradient in Light mode.
- **Spotlight Glass Cards** — Mouse-tracking radial spotlight glow on interactive cards (Linear / Raycast aesthetic).
- **Command Palette (`⌘K` / `Ctrl+K`)** — Instant keyboard search across all pages, phases, skills, all 60 days, and quick actions (theme toggle & next step).
- **Private Local Progress** — All completed days are stored in `localStorage` via Zustand; nothing leaves your browser.

---

## 5-Device Responsive Design

The layout, typography (`clamp`), navigation, Bento grid, interactive graph, detail drawer, and charts adapt cleanly across 5 device classes:

| Device Class | Breakpoint | Tailwind Prefix | Layout Adaptation |
|---|---|---|---|
| **Small Mobile** | `320px – 479px` | default | Compact header (icon mark + actions), `24px` outer gutters, 2x2 Bento track filter, stacked full-width CTAs, 2x2 metrics strip, single-column grids, bottom-sheet graph drawer |
| **Large Mobile** | `480px – 767px` | `xs:` / `sm:` | Brand title visible in header, `32px` outer gutters, inline CTA row, 2-column Bento, balanced 2-column outcome/pillar grids (`xs:col-span-2` on 3rd item), `520px` graph |
| **Tablet** | `768px – 1023px` | `md:` | Full header nav pill bar + smart Continue pill, `48px` outer gutters, 2-column Bento with full-width featured phases, 4-column metrics strip, right-side graph detail panel (`360px`) |
| **Laptop** | `1024px – 1439px` | `lg:` / `xl:` | `1280px` max container (`64px` gutters), 12-column asymmetric Bento grid, `740px` interactive React Flow graph, serpentine day-flow graph, side-by-side Bar + Radar charts |
| **Desktop / Ultrawide** | `1440px+` | `2xl:` / `3xl:` | Unified `1320px` outer container across all pages and sections, `21:10` widescreen hero & FDE frames, `820px` dependency graph canvas, `320px` chart height |

---

## Architecture (Modular Monolith)

```text
app/                            # Thin Next.js App Router pages & metadata
├── page.tsx                    # Landing page
├── roadmap/page.tsx            # Bento Explorer + Dependency Graph
├── phases/[slug]/page.tsx      # 10 statically generated phase pages (via React.use(params) + Suspense)
├── fde/page.tsx                # What is an FDE?
├── progress/page.tsx           # Progress dashboard & skill radar
├── not-found.tsx / error.tsx   # Custom 404 & error boundary
├── favicon.ico / icon.svg      # Custom FDE brand favicons
├── apple-icon.tsx              # Generated 180×180 Apple touch icon
├── opengraph-image.tsx         # Generated 1200×630 Open Graph social card
├── twitter-image.tsx           # Generated 1200×630 Twitter summary card
├── manifest.ts                 # PWA Web App Manifest
└── sitemap.ts / robots.ts      # SEO routes with priorities & host

modules/                        # Domain-scoped feature modules (strict data / UI split)
├── roadmap/                    # data/ (phases 01–10, tracks, day-flow-layout), graph.ts, JourneyBento, TrackFilterBar, BentoPhaseCard, RoadmapGraph, DayFlow, DayNodeView
├── phases/                     # data/ (resource-kinds), PhaseDetails + 8 small section components (Breadcrumb, Prerequisites, Outcomes, ProgressBar, ProjectCard, ResourcesList, AdjacentNav, Fallback)
├── timeline/                   # DayChecklist + DayChecklistItem (Radix Checkbox, topic tags & confetti)
├── progress/                   # data/ (summary builders), store, hooks, ContinueButton, ProgressStatsGrid, PhaseBarChart, SkillRadarCard, SkillRadar, ResetProgressDialog, ProgressActionBar
├── fde/                        # data/ (content, faqs), FdeHeroVisual, FdePillarsGrid, FdeComparisonGrid, FdeFaqSection, FdeFaq
└── landing/                    # data/ (content), Hero, HeroShowcaseFrame, MomentumStrip, MetricTile, FdeTeaser, FinalCta

shared/                         # Cross-cutting UI & infrastructure
├── ui/                         # AmbientBackdrop, SkipLink, BrandMark, Badge, SectionDivider, JsonLd, SpotlightCard, PageHeader, SectionHeading, PhaseIcon, Reveal
├── seo/                        # Dynamic ImageResponse social card & JSON-LD schema builders
├── layout/                     # ScrollProgress, SiteHeader, DesktopNav, MobileNavDrawer, CommandMenu (⌘K), CommandMenuGroups, ThemeToggle, SiteFooter
├── providers/                  # AppProviders, ThemeStore
├── config/                     # Site metadata, SEO keywords & navigation links
└── lib/                        # cn, icon registry, confetti, useMounted
```

> Adding or editing a phase in `modules/roadmap/data/phases/` automatically updates the Bento explorer, dependency graph, static routes, command search, sitemap, and progress tracker.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components) & React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4, custom CSS design tokens, `tw-animate-css`
- **UI Primitives:** Radix UI (`Dialog`, `Tabs`, `Checkbox`, `AlertDialog`, `Accordion`, `VisuallyHidden`), `cmdk`, `lucide-react`, `sonner`
- **Motion & Visualization:** Framer Motion, `@number-flow/react`, React Flow (`@xyflow/react`), Recharts (`BarChart`, `RadarChart`), `canvas-confetti`
- **State:** Zustand (persisted to `localStorage`)

---

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Typecheck & lint
npx tsc --noEmit
npm run lint

# Create a production build
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
