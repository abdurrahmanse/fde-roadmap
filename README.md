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
| `/` | Landing page with luminous hero showcase, interactive asymmetric Bento Journey explorer, FDE overview teaser, and call to action |
| `/roadmap` | Dual-mode roadmap explorer: switch via Radix Tabs between the **Bento Explorer** (track-filtered spatial grid) and the **Dependency Graph** (interactive React Flow graph with detail drawer) |
| `/phases/[slug]` | Dedicated page for each of the 10 phases with key outcomes, serpentine day-flow graph, interactive day checklist (with confetti celebration on phase completion), and phase project |
| `/fde` | Concise breakdown of the Forward Deployed Engineer role and its 3 core pillars |
| `/progress` | Local progress dashboard with completion stats, Recharts bar chart by phase, next-day shortcut, and reset control |

Additional capabilities:
- **Dark & Light Mode Switch** — Persisted in `localStorage` with a pre-hydration init script to prevent theme flash.
- **Multi-Layer Gradient Backdrop** — Deep obsidian/indigo/violet aurora gradient in Dark mode and airy ice-blue/lavender/sky gradient in Light mode.
- **Spotlight Glass Cards** — Mouse-tracking radial spotlight glow on interactive cards (Linear / Raycast aesthetic).
- **Command Palette (`⌘K` / `Ctrl+K`)** — Instant keyboard search across all pages, phases, and skills.
- **Private Local Progress** — All completed days are stored in `localStorage` via Zustand; nothing leaves your browser.

---

## 5-Device Responsive Design

The layout, typography (`clamp`), navigation, vertical roadmap spine, interactive graph, detail drawer, and charts adapt cleanly across 5 device classes:

| Device Class | Breakpoint | Tailwind Prefix | Layout Adaptation |
|---|---|---|---|
| **Small Mobile** | `< 480px` | default | Compact floating header (logo mark + actions), stacked full-width CTAs, left-aligned 36px roadmap rail, bottom-sheet graph drawer |
| **Large Mobile** | `480px – 639px` | `xs:` | Brand title visible in header, inline CTA row, 2-column outcome grids, 44px roadmap rail |
| **Tablet** | `640px – 1023px` | `sm:` / `md:` | Full header nav pill bar + `Start Day 1` button, alternating 2-column center-spine vertical roadmap, right-side graph detail panel |
| **Laptop** | `1024px – 1439px` | `lg:` / `xl:` | Expanded container (`min(100% - 3rem, 1360px)`), full-height interactive React Flow graph (`760px`), serpentine day-flow graph on phase pages |
| **Desktop / Ultrawide** | `1440px+` | `2xl:` / `3xl:` | Generous outer gutters, wider showcase frames (`max-w-6xl`), `820px` dependency graph canvas, balanced typography ceiling |

---

## Architecture (Modular Monolith)

```text
app/                            # Thin Next.js App Router pages & metadata
├── page.tsx                    # Landing page
├── roadmap/page.tsx            # Journey Path + Dependency Graph
├── phases/[slug]/page.tsx      # 10 statically generated phase pages
├── fde/page.tsx                # What is an FDE?
├── progress/page.tsx           # Progress dashboard
├── not-found.tsx / error.tsx   # Custom 404 & error boundary
└── sitemap.ts / robots.ts      # SEO routes

modules/                        # Domain-scoped feature modules
├── roadmap/                    # Phase data (01–10), selectors, graph builder, JourneyBento, RoadmapGraph, DayFlow
├── timeline/                   # Interactive DayChecklist with Radix Checkbox & confetti
├── progress/                   # Zustand persisted store, hooks, ProgressBar, ProgressDashboard (Recharts)
└── landing/                    # Hero, FdeTeaser, FinalCta

shared/                         # Cross-cutting UI & infrastructure
├── ui/                         # SpotlightCard, PageHeader, SectionHeading, PhaseIcon, Reveal
├── layout/                     # SiteHeader, CommandMenu (⌘K), ThemeToggle, SiteFooter
├── providers/                  # AppProviders, ThemeStore
├── config/                     # Site metadata & navigation links
└── lib/                        # cn, icon registry, useMounted
```

> Adding or editing a phase in `modules/roadmap/data/phases/` automatically updates the vertical path, dependency graph, static routes, command search, sitemap, and progress tracker.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components) & React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4, custom CSS design tokens, `tw-animate-css`
- **UI Primitives:** Radix UI (`Dialog`, `Tabs`, `Checkbox`, `VisuallyHidden`), `cmdk`, `lucide-react`, `sonner`
- **Motion & Visualization:** Framer Motion (scroll-linked animations), React Flow (`@xyflow/react`), Recharts, `canvas-confetti`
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
