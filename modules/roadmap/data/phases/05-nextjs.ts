import type { PhaseDraft } from "../../types";

export const nextjs: PhaseDraft = {
  slug: "nextjs",
  title: "Next.js & Full-Stack",
  tagline: "From components to complete products.",
  summary:
    "App Router, Server Components, caching, Server Actions and route handlers: the full-stack toolkit for a frontend engineer.",
  icon: "layers",
  accent: "violet",
  level: "Intermediate",
  skills: ["App Router", "Server Components", "Caching", "Server Actions", "Route Handlers"],
  outcomes: [
    "Choose between server and client components deliberately",
    "Understand caching and rendering strategies",
    "Mutate data securely with Server Actions",
  ],
  prerequisites: ["react"],
  project: {
    title: "Multi-Page Product Dashboard",
    description:
      "A full-stack Next.js app with auth, a database, streaming UI and server-side data fetching.",
    deliverables: ["Authenticated routes", "Streaming with Suspense", "Server Actions"],
  },
  resources: [
    { title: "Next.js Documentation", url: "https://nextjs.org/docs", kind: "docs", free: true },
    { title: "Next.js Learn Course", url: "https://nextjs.org/learn", kind: "course", free: true },
    { title: "Vercel Academy", url: "https://vercel.com/academy", kind: "course", free: true },
  ],
  days: [
    { title: "Routing & layouts", topics: ["File conventions", "Nested layouts", "Dynamic routes"], task: "Scaffold a multi-page app with shared layouts.", hours: 3 },
    { title: "Server vs Client Components", topics: ["Boundaries", "Serialization", "Composition"], task: "Move data fetching to server components.", hours: 3 },
    { title: "Data fetching & caching", topics: ["use cache", "Revalidation", "Suspense streaming"], task: "Add cached and streamed sections to a page.", hours: 4 },
    { title: "Server Actions & forms", topics: ["Mutations", "Validation", "Optimistic UI"], task: "Build a create / edit flow with Zod validation.", hours: 3 },
    { title: "Auth & middleware", topics: ["Sessions", "Protected routes", "Proxy"], task: "Protect the dashboard routes.", hours: 3 },
    { title: "Metadata, SEO & images", topics: ["Metadata API", "next/image", "OG images"], task: "Add SEO metadata and dynamic OG images.", hours: 3 },
  ],
};
