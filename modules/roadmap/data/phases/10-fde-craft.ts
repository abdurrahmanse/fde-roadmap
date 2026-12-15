import type { PhaseDraft } from "../../types";

export const fdeCraft: PhaseDraft = {
  slug: "fde-craft",
  title: "The FDE Craft",
  tagline: "Engineer in the field, next to the customer.",
  summary:
    "What makes a Forward Deployed Engineer different: discovery, integrations, AI-powered features, communication and ownership of outcomes.",
  icon: "rocket",
  accent: "crimson",
  level: "Advanced",
  skills: ["Customer discovery", "Integrations", "LLM apps", "Technical writing", "Stakeholder comms"],
  outcomes: [
    "Translate messy customer problems into scoped solutions",
    "Integrate third-party systems and LLMs reliably",
    "Present, document and own delivery end to end",
  ],
  prerequisites: ["performance-production"],
  project: {
    title: "Customer-Ready Capstone",
    description:
      "Pick a real or simulated customer problem, run discovery, build an integrated AI-assisted solution and present it.",
    deliverables: ["Discovery doc", "Working integration demo", "Customer-facing walkthrough"],
  },
  resources: [
    { title: "Vercel AI SDK", url: "https://ai-sdk.dev/docs", kind: "docs", free: true },
    { title: "The Mom Test", url: "https://www.momtestbook.com", kind: "book", free: false },
    { title: "Google Technical Writing Courses", url: "https://developers.google.com/tech-writing", kind: "course", free: true },
    { title: "Palantir: Forward Deployed Engineer Overview", url: "https://www.palantir.com/careers/", kind: "docs", free: true },
  ],
  days: [
    { title: "What an FDE does", topics: ["Role anatomy", "Embedded delivery", "Impact metrics"], task: "Write a one-page FDE role map for a company you admire.", hours: 2 },
    { title: "Customer discovery", topics: ["Interviews", "Problem framing", "Scoping"], task: "Run a mock discovery call and produce a scope doc.", hours: 3 },
    { title: "Integration engineering", topics: ["Webhooks", "OAuth apps", "Idempotency & retries"], task: "Integrate two SaaS APIs with resilient retries.", hours: 4 },
    { title: "LLM-powered features", topics: ["Prompting", "Tool calling", "Evals & guardrails"], task: "Add a streaming AI assistant with tool calls.", hours: 4 },
    { title: "Communication & writing", topics: ["Design docs", "Demos", "Status updates"], task: "Record a 5-minute demo and write the handoff doc.", hours: 3 },
    { title: "Capstone & career", topics: ["Portfolio", "Interview prep", "Negotiation"], task: "Present the capstone and publish your portfolio.", hours: 4 },
  ],
};
