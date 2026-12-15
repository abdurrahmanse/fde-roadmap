import type { PhaseDraft } from "../../types";

export const dataApis: PhaseDraft = {
  slug: "data-apis",
  title: "Data, APIs & State",
  tagline: "Talk to the backend like a professional.",
  summary:
    "REST, GraphQL, server-state caching, client state stores and real-time data. Frontends are mostly about moving data well.",
  icon: "database",
  accent: "teal",
  level: "Intermediate",
  skills: ["REST & GraphQL", "TanStack Query", "Zustand", "WebSockets", "Auth flows"],
  outcomes: [
    "Separate server state from client state",
    "Handle loading, error and stale states gracefully",
    "Integrate authentication and real-time updates",
  ],
  prerequisites: ["react"],
  project: {
    title: "Real-Time Analytics Console",
    description:
      "A dashboard that streams live metrics, caches queries and supports filters synced to the URL.",
    deliverables: ["TanStack Query", "WebSocket feed", "URL-synced filters"],
  },
  resources: [
    { title: "TanStack Query Docs", url: "https://tanstack.com/query/latest", kind: "docs", free: true },
    { title: "GraphQL Learn", url: "https://graphql.org/learn/", kind: "docs", free: true },
    { title: "HTTP APIs — Postman Student Program", url: "https://www.postman.com/", kind: "tool", free: true },
  ],
  days: [
    { title: "HTTP & REST in depth", topics: ["Methods & status codes", "Pagination", "Caching headers"], task: "Document an API in Postman and call it from code.", hours: 3 },
    { title: "Server state", topics: ["Queries", "Mutations", "Cache invalidation"], task: "Replace manual fetches with TanStack Query.", hours: 4 },
    { title: "Client state", topics: ["Zustand", "Selectors", "Persistence"], task: "Add a persisted preferences store.", hours: 3 },
    { title: "GraphQL basics", topics: ["Queries", "Schemas", "Codegen"], task: "Consume a public GraphQL API with typed hooks.", hours: 3 },
    { title: "Real-time data", topics: ["WebSockets", "SSE", "Reconnect strategies"], task: "Stream live values into a chart.", hours: 3 },
    { title: "Authentication", topics: ["OAuth / OIDC", "Sessions vs JWT", "Token safety"], task: "Add sign-in with a hosted auth provider.", hours: 3 },
  ],
};
