import type { PhaseDraft } from "../../types";

export const typescript: PhaseDraft = {
  slug: "typescript",
  title: "TypeScript",
  tagline: "Make illegal states unrepresentable.",
  summary:
    "Static types that scale: generics, narrowing, utility types and runtime validation at the boundaries.",
  icon: "shield-check",
  accent: "blue",
  level: "Intermediate",
  skills: ["Type inference", "Generics", "Narrowing", "Utility types", "Zod validation"],
  outcomes: [
    "Model domain data with unions and generics",
    "Configure a strict tsconfig",
    "Validate untrusted data with schemas",
  ],
  prerequisites: ["javascript-core"],
  project: {
    title: "Typed API Client SDK",
    description:
      "Design a small, fully typed SDK for a public REST API with runtime validation of responses.",
    deliverables: ["Strict mode", "Zod schemas", "Generated docs"],
  },
  resources: [
    { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html", kind: "docs", free: true },
    { title: "Total TypeScript — Beginner Tutorial", url: "https://www.totaltypescript.com/tutorials", kind: "course", free: true },
    { title: "Type Challenges", url: "https://github.com/type-challenges/type-challenges", kind: "tool", free: true },
  ],
  days: [
    { title: "Why TypeScript", topics: ["Setup", "Inference", "Basic annotations"], task: "Migrate a JS file to TS with zero `any`.", hours: 3 },
    { title: "Unions & narrowing", topics: ["Discriminated unions", "Type guards", "never"], task: "Model a payment state machine.", hours: 3 },
    { title: "Generics", topics: ["Constraints", "Defaults", "Generic components"], task: "Write a typed `fetchJson<T>` helper.", hours: 3 },
    { title: "Utility & mapped types", topics: ["Pick / Omit / Partial", "keyof", "Template literals"], task: "Complete 5 type challenges.", hours: 3 },
    { title: "Runtime validation", topics: ["Zod", "z.infer", "Parsing at boundaries"], task: "Validate an API response and infer types from the schema.", hours: 3 },
    { title: "Strict config & DX", topics: ["tsconfig", "ESLint", "Declaration files"], task: "Publish the SDK skeleton with strict mode.", hours: 3 },
  ],
};
