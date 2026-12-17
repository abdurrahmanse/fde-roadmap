import type { PhaseDraft } from "../../types";

export const rapidPrototyping: PhaseDraft = {
  slug: "rapid-prototyping",
  title: "48h Customer MVPs",
  shortTitle: "MVP",
  tagline: "Turn vague customer ideas into live demos in 48 hours.",
  summary: "Rapid React & Next.js interfaces, live data workflows, and executive-ready prototypes.",
  icon: "zap",
  accent: "cyan",
  level: "Entry",
  years: "Yr 0.5–1",
  skills: ["React", "Next.js", "Tailwind", "Radix UI", "Interactive Demos"],
  outcomes: [
    "Ship a working customer-specific workflow in 48 hours",
    "Design clear operational UIs without a dedicated designer",
    "Demo live software directly to customer stakeholders",
  ],
  prerequisites: ["engineering-core"],
  project: {
    title: "48-Hour Ops Console MVP",
    description: "Ship a live customer triage dashboard with filtering, actions, and real API data.",
    deliverables: ["Deployed preview URL", "Keyboard-fast UI", "5-min live demo"],
  },
  resources: [
    { title: "Next.js App Router Docs", url: "https://nextjs.org/docs", kind: "docs", free: true },
    { title: "React Learn", url: "https://react.dev/learn", kind: "docs", free: true },
    { title: "Radix UI Primitives", url: "https://www.radix-ui.com/primitives", kind: "docs", free: true },
  ],
  days: [
    { title: "Rapid wireframe to UI", topics: ["Layout grids", "Tailwind", "Visual hierarchy"], task: "Build an operational dashboard shell in 90 minutes.", hours: 3 },
    { title: "Accessible UI primitives", topics: ["Dialogs", "Tables", "Command palettes"], task: "Wire a keyboard-navigable triage drawer.", hours: 3 },
    { title: "Server & Client boundaries", topics: ["App Router", "Streaming", "Actions"], task: "Connect real backend mutations with optimistic UI.", hours: 4 },
    { title: "Data-dense visualization", topics: ["Charts", "KPI strips", "Empty states"], task: "Add interactive trend charts with graceful fallbacks.", hours: 3 },
    { title: "Seed realistic customer data", topics: ["Fixtures", "Edge cases", "CSV import"], task: "Populate the demo with realistic messy client records.", hours: 3 },
    { title: "48h demo & iteration loop", topics: ["Live feedback", "Fast patching", "Deploy"], task: "Record a crisp 3-minute walkthrough & ship live.", hours: 3 },
  ],
};
