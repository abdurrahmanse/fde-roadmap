# fde-roadmap

> A premium, Apple-inspired Next.js application built on the [Apple DESIGN.md](https://getdesign.md/apple/design-md) design system from getdesign.md.

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-06b6d4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## About

**fde-roadmap** is a museum-gallery grade product showcase that applies Apple's complete design language to a modern Next.js 16 application. Every visual decision — colors, typography, layout, elevation, and components — is sourced directly from the Apple DESIGN.md published on [getdesign.md](https://getdesign.md/apple/design-md).

Instead of shipping generic AI layouts, fde-roadmap uses a curated DESIGN.md as its single source of truth, keeping every page consistent with one visual language.

## Design System

All Apple design tokens are captured in [`DESIGN.md`](./DESIGN.md) and wired into the Tailwind theme via `@theme` in `app/globals.css`.

| Category | Details |
|---|---|
| **Primary color** | Action Blue — `#0066cc` (the only interactive accent) |
| **Surfaces** | Canvas `#ffffff`, parchment `#f5f5f7`, near-black tiles `#272729` / `#2a2a2c` / `#252527` |
| **Typography** | SF Pro Display (headlines) / SF Pro Text (body), system font stack |
| **Body copy** | 17px, weight 400, line-height 1.47, tight tracking `-0.374px` |
| **Headlines** | Weight 600, negative letter-spacing (`-0.28` → `-0.374px`) |
| **Components** | Pill CTAs, full-bleed product tiles, utility cards, global nav, footer |
| **Elevation** | Single product shadow — `rgba(0,0,0,0.22) 3px 5px 30px`; nothing else |

## Features

- **Apple DESIGN.md applied end-to-end** — colors, type, spacing, radius, components
- **Alternating full-bleed product tiles** — light / parchment / dark section rhythm
- **Pill-shaped primary CTAs** with `transform: scale(0.95)` press feedback
- **True-black global nav** with category links and utility icons
- **Store grid** with hairline-border utility cards
- **Responsive breakpoints** matching Apple's layout behavior (480px → 1440px)
- **Zero decorative chrome** — no gradients, no card shadows, no decorative borders

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm, yarn, pnpm, or bun

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
fde-roadmap/
├── DESIGN.md              # Apple design tokens (from getdesign.md)
├── README.md
├── package.json
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── app/
│   ├── layout.tsx         # Root layout + metadata
│   ├── page.tsx           # Apple-styled home page
│   ├── globals.css        # Tailwind theme with Apple @theme tokens
│   └── favicon.ico
├── public/
│   ├── next.svg
│   ├── vercel.svg
│   ├── globe.svg
│   ├── window.svg
│   └── file.svg
└── .vscode/
    └── mcp.json           # getdesign MCP server configuration
```

## Deployment

Deploy instantly on [Vercel](https://vercel.com):

```bash
vercel
```

Or connect your GitHub repository for automatic deployments on every push.

## Design Principles

1. **Photography first** — UI chrome recedes so the product can speak.
2. **One accent color** — Action Blue (`#0066cc`) carries every interactive element.
3. **No decorative chrome** — no gradients, no shadows on cards/buttons/text.
4. **Surface contrast** — alternating light/parchment/dark tiles create rhythm without dividers.
5. **SF Pro typography** — 600-weight headlines with negative tracking; 17px body at 1.47 leading.
6. **One shadow** — reserved exclusively for product imagery resting on a surface.

## Tech Stack

- [Next.js 16](https://nextjs.org/) — App Router, React Server Components, Turbopack
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/) — `@theme` design tokens
- [TypeScript 5](https://www.typescriptlang.org/)

## License

This project applies the Apple DESIGN.md from [getdesign.md](https://getdesign.md/apple/design-md) as a design reference. Apple and its logo are trademarks of Apple Inc., not affiliated with or endorsed by this project.

## Get Your Own DESIGN.md

Browse 500+ design system analyses at [getdesign.md](https://getdesign.md/design-md) or request a private DESIGN.md for any website at [getdesign.md/request](https://getdesign.md/request).
