import type { PhaseDraft } from "../../types";

export const engineeringCore: PhaseDraft = {
  slug: "engineering-core",
  title: "Systems & Speed Core",
  shortTitle: "Core",
  tagline: "Move fast in any codebase, terminal, or network.",
  summary: "Linux CLI, Git workflows, HTTP internals, and bilingual Python + TypeScript debugging.",
  icon: "terminal",
  accent: "blue",
  level: "Entry",
  years: "Yr 0–0.5",
  skills: ["Linux & CLI", "Git", "HTTP / DNS", "TypeScript", "Python"],
  outcomes: [
    "Debug unfamiliar repos & network calls fast",
    "Automate field tasks with CLI & Python scripts",
    "Ship clean TypeScript services without hand-holding",
  ],
  prerequisites: [],
  project: {
    title: "Field CLI Diagnostics Kit",
    description: "Build a TypeScript + Python CLI tool that audits latency, TLS, and API health.",
    deliverables: ["CLI binary", "JSON health report", "Clean Git PRs"],
  },
  resources: [
    { title: "Missing Semester of CS Education (MIT)", url: "https://missing.csail.mit.edu", kind: "course", free: true },
    { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html", kind: "docs", free: true },
    { title: "Pro Git Book", url: "https://git-scm.com/book/en/v2", kind: "book", free: true },
  ],
  days: [
    { title: "Unix shell & process tooling", topics: ["zsh / bash", "jq & rg", "SSH"], task: "Inspect live logs and parse JSON API payloads from CLI.", hours: 3 },
    { title: "HTTP, TLS & DNS internals", topics: ["Headers", "CORS", "curl & DevTools"], task: "Diagnose a failing CORS & TLS handshake end to end.", hours: 3 },
    { title: "Clean Git & rapid PRs", topics: ["Rebase", "Bisect", "Atomic commits"], task: "Find a regression commit using git bisect.", hours: 3 },
    { title: "TypeScript strict fundamentals", topics: ["Unions", "Generics", "Zod"], task: "Write a schema-validated REST client in strict TS.", hours: 3 },
    { title: "Python data & scripting", topics: ["uv / venv", "httpx", "Asyncio"], task: "Write a resilient concurrent CSV-to-API loader.", hours: 3 },
    { title: "Debugger & profiling habits", topics: ["Breakpoints", "Flamegraphs", "Memory"], task: "Profile and cut a slow script runtime by 5x.", hours: 3 },
  ],
};
