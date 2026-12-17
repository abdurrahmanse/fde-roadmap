---
version: 3.0
name: Carbon-Studio-Cobalt-Cyan
description: A crisp, modern, minimalist glassmorphism + Carbon Studio design system pairing Outfit display typography, Inter UI copy, and JetBrains Mono metrics with Cobalt, Cyan, and Emerald accents across Dark and Light themes.
---

# FDE Roadmap Design System (v3.0 — Carbon Studio)

## 1. Typography System (`app/layout.tsx`, `app/globals.css`)
- **Display / Headings (`--font-outfit` → `--font-display`)**: `Outfit` (weights `500`, `600`, `700`) via `next/font/google`
- **Body / UI (`--font-inter` → `--font-sans`)**: `Inter` (weights `400`, `500`, `600`, `700`) via `next/font/google`
- **Monospace / Badges / Counters (`--font-jetbrains` → `--font-mono`)**: `JetBrains Mono` (weights `400`, `500`, `600`) via `next/font/google`

---

## 2. Color Tokens (`app/globals.css`)

### Dark Mode (Default — Carbon Obsidian)
| Token | Value | Purpose |
|---|---|---|
| `--canvas` | `#060911` | Deep carbon canvas |
| `--surface` | `#0c1220` | Elevated card surface |
| `--surface-2` | `#121a2d` | Secondary surface |
| `--ink` | `#f4f7fb` | Primary text |
| `--ink-soft` | `rgb(244 247 251 / 0.85)` | Secondary readable copy |
| `--muted` | `#93a1b8` | Supporting descriptions |
| `--subtle` | `#64748b` | Metadata & monospace labels |
| `--accent` | `#3b82f6` | Cobalt primary accent |
| `--accent-bright` | `#38bdf8` | Luminous Cyan highlight |
| `--accent-soft` | `rgb(56 189 248 / 0.13)` | Tinted pill & active tab fill |
| `--accent-text` | `#7dd3fc` | High-contrast accent text |
| `--success` | `#10b981` | Emerald completion state |

### Light Mode (Studio Alabaster)
| Token | Value | Purpose |
|---|---|---|
| `--canvas` | `#f6f9fc` | Crisp alabaster canvas |
| `--surface` | `#ffffff` | Frosted white surface |
| `--surface-2` | `#edf4fb` | Secondary tinted surface |
| `--ink` | `#0b1220` | Deep slate ink |
| `--ink-soft` | `rgb(11 18 32 / 0.84)` | Secondary readable copy |
| `--muted` | `#475569` | Supporting descriptions |
| `--subtle` | `#64748b` | Metadata & monospace labels |
| `--accent` | `#2563eb` | Deep Cobalt primary accent |
| `--accent-bright` | `#0284c7` | Cyan highlight |
| `--accent-soft` | `rgb(37 99 235 / 0.1)` | Tinted pill & active tab fill |
| `--accent-text` | `#0369a1` | WCAG-AA accent text on light |
| `--success` | `#059669` | Emerald completion state |

---

## 3. Living Ambient Backdrop & 3-Tier Glass Elevation
- **Multi-layer radial + linear gradient** (`--gradient-backdrop`)
- **3 slow-drifting aurora orbs** (`.ambient-orb-1/2/3`, Cobalt / Cyan / Emerald)
- **Architectural dot-matrix pattern** (`.ambient-grid`, `28px × 28px`)
- **Subtle film-grain overlay** (`.ambient-noise`)
- **3-tier glass**: `.glass`, `.glass-strong`, `.glass-featured` (Cobalt-to-Cyan dual-background border + outer glow) + pointer-tracking 1px luminous border ring in `SpotlightCard`.

---

## 4. Iconography & Modular Creative Sections
- Unified `lucide-react` iconography across navigation (`DesktopNav`, `MobileNavDrawer`, `SiteFooter`), 12-column asymmetric split Hero (`Hero`, `HeroShowcaseFrame`), 10-phase interactive `StackRibbon`, `MomentumStrip` KPI tiles, `TrackFilterBar`, `BentoPhaseCard`, FDE pillars/comparisons/FAQ, Phase details, and Progress dashboard.
- Unified 5-device `.container-page` (`1280px` → `1320px` @ `1440px+`) across every page and section.
