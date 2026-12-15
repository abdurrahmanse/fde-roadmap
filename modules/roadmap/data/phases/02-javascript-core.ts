import type { PhaseDraft } from "../../types";

export const javascriptCore: PhaseDraft = {
  slug: "javascript-core",
  title: "JavaScript Core",
  tagline: "Think in functions, objects and the event loop.",
  summary:
    "Deep, practical JavaScript: scope, closures, async, modules and DOM manipulation. Master the language, not just the syntax.",
  icon: "braces",
  accent: "amber",
  level: "Beginner",
  skills: ["ES2024+", "Closures & scope", "Async / Promises", "DOM & Events", "ES Modules"],
  outcomes: [
    "Reason about scope, closures and `this`",
    "Write async code with async/await and handle errors",
    "Manipulate the DOM without a framework",
  ],
  prerequisites: ["web-foundations"],
  project: {
    title: "Vanilla JS Task Dashboard",
    description:
      "A keyboard-friendly task board with drag and drop, local persistence and a public API integration.",
    deliverables: ["No frameworks", "localStorage persistence", "Fetch + error states"],
  },
  resources: [
    { title: "javascript.info", url: "https://javascript.info", kind: "course", free: true },
    { title: "You Don't Know JS Yet", url: "https://github.com/getify/You-Dont-Know-JS", kind: "book", free: true },
    { title: "MDN JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", kind: "docs", free: true },
  ],
  days: [
    { title: "Types, variables, control flow", topics: ["let / const", "Coercion", "Truthiness"], task: "Solve 10 kata on a practice site.", hours: 3 },
    { title: "Functions & closures", topics: ["Scope", "Closures", "Higher-order functions"], task: "Implement debounce, once and memoize from scratch.", hours: 3 },
    { title: "Objects, arrays, iteration", topics: ["Destructuring", "map / filter / reduce", "Immutability"], task: "Refactor loops into pipelines on a sample dataset.", hours: 3 },
    { title: "Async JavaScript", topics: ["Event loop", "Promises", "async / await"], task: "Fetch and combine data from two APIs with error handling.", hours: 4 },
    { title: "DOM & events", topics: ["Selectors", "Event delegation", "Rendering lists"], task: "Build an accessible tabs component.", hours: 3 },
    { title: "Modules & tooling", topics: ["ES modules", "npm", "Vite"], task: "Split the dashboard into modules and bundle with Vite.", hours: 3 },
  ],
};
