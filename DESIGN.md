---
version: 2.0
name: FDE-Roadmap-Design-System
description: A modern, creative, minimalist glassmorphism + electric-gradient design system inspired by Linear, Vercel, and Raycast. Supports full Dark and Light themes, 3-tier frosted glass elevation, pointer-tracking spotlight borders, and unified 5-device fluid responsiveness.
---

# FDE Roadmap Design System

## 1. Color Tokens (`app/globals.css`)

### Dark Mode (Default)
| Token | Value | Purpose |
|---|---|---|
| `--canvas` | `#060612` | Base deep obsidian canvas |
| `--surface` | `#0e0e1e` | Elevated surface |
| `--surface-2` | `#15152a` | Secondary surface |
| `--ink` | `#f5f5fa` | Primary text |
| `--ink-soft` | `rgb(245 245 250 / 0.84)` | Secondary readable copy |
| `--muted` | `#9898b0` | Supporting descriptions |
| `--subtle` | `#6b6b84` | Metadata & monospace labels |
| `--accent` | `#6366f1` | Electric Indigo primary accent |
| `--accent-bright` | `#818cf8` | Luminous highlights & progress beams |
| `--accent-soft` | `rgb(99 102 241 / 0.14)` | Tinted pill & active tab fill |
| `--accent-text` | `#a5b4fc` | High-contrast accent text |
| `--line` | `rgb(255 255 255 / 0.09)` | Subtle card hairline |
| `--line-strong` | `rgb(255 255 255 / 0.18)` | Hover/elevated hairline |

### Light Mode
| Token | Value | Purpose |
|---|---|---|
| `--canvas` | `#f4f6ff` | Airy ice-blue canvas |
| `--surface` | `#ffffff` | Elevated frosted white surface |
| `--surface-2` | `#eef1ff` | Secondary tinted surface |
| `--ink` | `#0f172a` | Primary slate ink |
| `--ink-soft` | `rgb(15 23 42 / 0.82)` | Secondary readable copy |
| `--muted` | `#475569` | Supporting descriptions |
| `--subtle` | `#64748b` | Metadata & monospace labels |
| `--accent` | `#4f46e5` | Deep Indigo primary accent |
| `--accent-bright` | `#6366f1` | Luminous highlights |
| `--accent-soft` | `rgb(79 70 229 / 0.1)` | Tinted pill & active tab fill |
| `--accent-text` | `#4338ca` | WCAG-AA accent text on light |
| `--line` | `rgb(15 23 42 / 0.09)` | Subtle hairline |
| `--line-strong` | `rgb(15 23 42 / 0.18)` | Hover/elevated hairline |

---

## 2. Ambient Living Backdrop
- **Multi-layer radial + linear gradient** (`--gradient-backdrop`)
- **3 slow-drifting aurora orbs** (`.ambient-orb-1`, `.ambient-orb-2`, `.ambient-orb-3` with `aurora-drift` keyframes, disabled under `prefers-reduced-motion`)
- **Radial-masked architectural grid** (`.ambient-grid`, `64px × 64px`)
- **Subtle film-grain noise overlay** (`.ambient-noise` SVG `feTurbulence` at `0.032` dark / `0.022` light)

---

## 3. 3-Tier Glass Elevation System
1. **Level 1 — `.glass`**: Standard frosted surface (`blur(20px) saturate(150%)`) with 1px `--line` border and inner top highlight.
2. **Level 2 — `.glass-strong`**: Elevated surface (`blur(28px) saturate(165%)`) with soft drop shadow, stronger border, and top specular rim highlight.
3. **Level 3 — `.glass-featured`**: Dual-background (`padding-box` / `border-box`) luminous electric gradient border + indigo outer glow for hero frames and featured cards.

Interactive cards use `SpotlightCard` (`shared/ui/card.tsx`), combining a pointer-tracking radial interior glow with a masked 1px luminous border ring.

---

## 4. Typography & Core Components
- **Fonts**: `GeistSans` (`--font-sans`) & `GeistMono` (`--font-mono`)
- **Fluid Scale**:
  - `.t-hero`: `clamp(2rem, 5.8vw, 4.85rem)`, weight `600`, tracking `-0.04em`
  - `.t-display`: `clamp(1.6rem, 3.8vw, 3.1rem)`, weight `600`, tracking `-0.035em`
  - `.t-heading`: `clamp(1.2rem, 2.2vw, 1.75rem)`, weight `600`, tracking `-0.025em`
  - `.t-lead`: `clamp(0.975rem, 1.5vw, 1.25rem)`, weight `400`, tracking `-0.01em`
- **Core Primitives**:
  - `BrandMark` (`shared/ui/brand-mark.tsx`): Custom geometric forward-path prism SVG mark
  - `Badge` (`shared/ui/badge.tsx`): `accent`, `neutral`, `outline`, `success` variants (`sm` / `md`) with optional glowing status dot
  - `SectionDivider` (`shared/ui/divider.tsx`): `.hairline-glow` electric gradient rule
  - `ScrollProgress` (`shared/layout/scroll-progress.tsx`): Top viewport reading-progress beam
  - `.btn-primary` / `.btn-secondary`: Pill CTAs with electric gradient fill / frosted glass border

---

## 5. 5-Device Unified Container (`.container-page`)
All pages and structural sections align to the exact same `.container-page` width:
- **Small Mobile (`320px–479px`)**: `min(100% - 1.5rem, 1280px)`
- **Large Mobile (`480px–767px`)**: `min(100% - 2rem, 1280px)`
- **Tablet (`768px–1023px`)**: `min(100% - 3rem, 1280px)`
- **Laptop (`1024px–1439px`)**: `min(100% - 4rem, 1280px)`
- **Desktop / Ultrawide (`1440px+`)**: `min(100% - 5rem, 1320px)`
