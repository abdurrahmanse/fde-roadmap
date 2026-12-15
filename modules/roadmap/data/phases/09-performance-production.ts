import type { PhaseDraft } from "../../types";

export const performanceProduction: PhaseDraft = {
  slug: "performance-production",
  title: "Performance & Production",
  tagline: "Fast, observable and deployed.",
  summary:
    "Core Web Vitals, bundle analysis, deployment platforms, monitoring and incident response for real production apps.",
  icon: "gauge",
  accent: "orange",
  level: "Advanced",
  skills: ["Core Web Vitals", "Bundle analysis", "CDN & caching", "Observability", "Docker basics"],
  outcomes: [
    "Diagnose and fix LCP, INP and CLS problems",
    "Deploy with preview environments and rollbacks",
    "Monitor errors and performance in production",
  ],
  prerequisites: ["nextjs", "data-apis", "testing-quality", "design-systems"],
  project: {
    title: "Performance Budget Overhaul",
    description:
      "Take a slow app, set a performance budget, fix the bottlenecks and prove the gains with before/after reports.",
    deliverables: ["Lighthouse CI", "Error monitoring", "Measured improvements"],
  },
  resources: [
    { title: "web.dev Performance", url: "https://web.dev/learn/performance", kind: "course", free: true },
    { title: "Chrome DevTools Docs", url: "https://developer.chrome.com/docs/devtools", kind: "docs", free: true },
    { title: "Sentry for Next.js", url: "https://docs.sentry.io/platforms/javascript/guides/nextjs/", kind: "docs", free: true },
  ],
  days: [
    { title: "Measuring performance", topics: ["Core Web Vitals", "Lighthouse", "RUM vs lab"], task: "Baseline an app and record scores.", hours: 3 },
    { title: "Loading performance", topics: ["Image & font optimization", "Code splitting", "Prefetching"], task: "Cut LCP below 2.5s.", hours: 4 },
    { title: "Runtime performance", topics: ["Rendering cost", "Long tasks", "Virtualization"], task: "Fix an INP regression with the profiler.", hours: 3 },
    { title: "Deploying", topics: ["Vercel / Cloudflare", "Env vars", "Preview deployments"], task: "Set up deploy previews and a rollback drill.", hours: 3 },
    { title: "Observability", topics: ["Error tracking", "Logging", "Analytics"], task: "Wire Sentry and a product analytics tool.", hours: 3 },
    { title: "Containers & CI/CD", topics: ["Docker basics", "Pipelines", "Release strategy"], task: "Containerize the app and automate the release.", hours: 3 },
  ],
};
