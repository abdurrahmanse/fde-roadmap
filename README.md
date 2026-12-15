# FDE Roadmap

A simple, day-by-day roadmap from junior software engineer to frontend / forward deployed engineer.
Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4 and Radix UI primitives, styled with the Apple design language in [`DESIGN.md`](./DESIGN.md).

## Pages

| Route | Purpose |
|---|---|
| `/` | Landing: hero, roadmap graph, phase cards |
| `/roadmap` | Interactive prerequisite graph (React Flow); list view on mobile |
| `/phases/[slug]` | One page per phase: goals, day flow graph, day checklist, project |
| `/fde` | What a forward deployed engineer is |
| `/progress` | Local progress dashboard |

## Architecture (modular monolith)

```
app/        thin routes only
modules/    roadmap (data, graph, components) · phases · timeline · progress · landing
shared/     ui · layout · providers · config · lib
```

Roadmap content lives in `modules/roadmap/data/phases/*.ts`, one file per phase. Add a phase there and the graph, pages, sitemap and progress tracking update automatically.

## Scripts

```bash
npm run dev     # development
npm run build   # production build
npm run lint
```

Progress is stored in `localStorage`; nothing leaves the browser.
