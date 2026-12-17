import type { PhaseDraft } from "../../types";

export const productLoop: PhaseDraft = {
  slug: "product-loop",
  title: "Platform & Product Loop",
  shortTitle: "SDK",
  tagline: "Turn 5 bespoke customer hacks into 1 reusable platform primitive.",
  summary: "Abstracting field learnings into core SDKs, config-driven templates, and shared libraries.",
  icon: "blocks",
  accent: "orange",
  level: "Pro Max",
  years: "Yr 5–6",
  skills: ["SDK Design", "Core Abstractions", "Multi-Tenancy", "Config Engines", "Product Strategy"],
  outcomes: [
    "Spot repeating customer patterns and generalize them cleanly",
    "Ship versioned SDKs and extension hooks without breaking clients",
    "Cut future customer onboarding time from weeks to hours",
  ],
  prerequisites: ["customer-discovery", "ai-agents-evals", "reliability-security"],
  project: {
    title: "Reusable Field-to-Platform SDK",
    description: "Extract custom client integrations into a typed, config-driven plugin SDK.",
    deliverables: ["Typed plugin SDK", "Migration guide", "1-command bootstrap"],
  },
  resources: [
    { title: "Martin Fowler — Sacrificial Architecture", url: "https://martinfowler.com/bliki/SacrificialArchitecture.html", kind: "docs", free: true },
    { title: "A Philosophy of Software Design", url: "https://web.stanford.edu/~ouster/cgi-bin/book.php", kind: "book", free: false },
    { title: "Designing Data-Intensive Applications", url: "https://dataintensive.net", kind: "book", free: false },
  ],
  days: [
    { title: "Mining field patterns", topics: ["Rule of Three", "Fork tax", "Signal vs noise"], task: "Audit 3 custom deployments and isolate shared seams.", hours: 3 },
    { title: "Clean extension APIs", topics: ["Hooks", "Adapters", "Backward compat"], task: "Design a typed plugin boundary hiding client quirks.", hours: 4 },
    { title: "Config-driven workflows", topics: ["JSON/YAML DSL", "Validation", "Feature flags"], task: "Replace hardcoded customer branches with schema config.", hours: 4 },
    { title: "Zero-to-one starter templates", topics: ["Scaffolding", "Sensible defaults", "Docs"], task: "Build a template that deploys a new tenant in 10 mins.", hours: 3 },
    { title: "Upgrading legacy field forks", topics: ["Codemods", "Strangler fig", "Deprecations"], task: "Migrate an old bespoke client onto the core SDK.", hours: 3 },
    { title: "Influencing core roadmap", topics: ["RFC pitches", "ARR impact", "Product sync"], task: "Pitch a platform primitive backed by field telemetry.", hours: 3 },
  ],
};
