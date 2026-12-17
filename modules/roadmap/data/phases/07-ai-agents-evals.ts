import type { PhaseDraft } from "../../types";

export const aiAgentsEvals: PhaseDraft = {
  slug: "ai-agents-evals",
  title: "AI Agents & Evals",
  shortTitle: "AI",
  tagline: "Ship reliable enterprise RAG, tool-calling agents & evals.",
  summary: "Hybrid retrieval, structured tool calling, human-in-the-loop UIs, and automated eval harnesses.",
  icon: "bot",
  accent: "pink",
  level: "Senior",
  years: "Yr 3.5–4.5",
  skills: ["Enterprise RAG", "Tool Calling", "Eval Harnesses", "Guardrails", "Streaming UX"],
  outcomes: [
    "Build permission-aware RAG over private enterprise docs",
    "Ship deterministic tool-calling agents with human approval",
    "Gate prompt & model changes behind automated eval suites",
  ],
  prerequisites: ["system-integration", "cloud-deployment"],
  project: {
    title: "Evaluated Enterprise Field Copilot",
    description: "Build a permission-aware AI copilot with tool calls, citations, and 50+ regression evals.",
    deliverables: ["Hybrid search + ACLs", "Approval UX", "Automated eval CI"],
  },
  resources: [
    { title: "Vercel AI SDK Docs", url: "https://ai-sdk.dev/docs", kind: "docs", free: true },
    { title: "Anthropic — Building Effective Agents", url: "https://www.anthropic.com/research/building-effective-agents", kind: "docs", free: true },
    { title: "Hamel Husain — Your AI Product Needs Evals", url: "https://hamel.dev/blog/posts/evals/", kind: "course", free: true },
  ],
  days: [
    { title: "Hybrid retrieval & chunking", topics: ["BM25 + Vectors", "Reranking", "Citations"], task: "Build a hybrid search pipeline with source-line citations.", hours: 4 },
    { title: "Document ACLs & permissions", topics: ["Row-level security", "Tenant isolation", "Leak tests"], task: "Enforce strict per-user document ACLs at retrieval time.", hours: 3 },
    { title: "Structured tool-calling loops", topics: ["JSON schemas", "Retries", "State machines"], task: "Wire 3 typed API tools with bounded step budgets.", hours: 4 },
    { title: "Human-in-the-loop approval UX", topics: ["Streaming", "Diff previews", "Undo"], task: "Require explicit operator confirmation before mutations.", hours: 3 },
    { title: "Automated eval harnesses", topics: ["Golden datasets", "LLM-as-judge", "Latency/cost"], task: "Build a 50-case eval runner tracking accuracy & cost.", hours: 4 },
    { title: "Guardrails & prompt injection", topics: ["Input/output filters", "Sandboxing", "Fallbacks"], task: "Red-team your agent and add deterministic policy checks.", hours: 3 },
  ],
};
