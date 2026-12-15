import type { PhaseDraft } from "../../types";

export const testingQuality: PhaseDraft = {
  slug: "testing-quality",
  title: "Testing & Quality",
  tagline: "Ship with confidence, not hope.",
  summary:
    "Unit, component and end-to-end tests, linting, type safety and CI. Build the safety net that lets you move fast.",
  icon: "flask-conical",
  accent: "grass",
  level: "Intermediate",
  skills: ["Vitest", "Testing Library", "Playwright", "ESLint & Prettier", "GitHub Actions"],
  outcomes: [
    "Write tests that describe behavior, not implementation",
    "Automate checks in CI on every pull request",
    "Debug failures using traces and reproducible tests",
  ],
  prerequisites: ["react"],
  project: {
    title: "Fully Tested Checkout Flow",
    description:
      "Add unit, component and E2E coverage to a checkout flow, with a CI pipeline blocking bad merges.",
    deliverables: ["80%+ meaningful coverage", "Playwright E2E", "CI pipeline"],
  },
  resources: [
    { title: "Testing Library Docs", url: "https://testing-library.com/docs/", kind: "docs", free: true },
    { title: "Playwright Docs", url: "https://playwright.dev/docs/intro", kind: "docs", free: true },
    { title: "Vitest Guide", url: "https://vitest.dev/guide/", kind: "docs", free: true },
  ],
  days: [
    { title: "Testing mindset", topics: ["Test pyramid", "What to test", "AAA pattern"], task: "Write unit tests for pure utilities.", hours: 3 },
    { title: "Component testing", topics: ["Testing Library", "User events", "Queries by role"], task: "Test a form component accessibly.", hours: 3 },
    { title: "Mocking network", topics: ["MSW", "Fixtures", "Error cases"], task: "Test loading, success and failure states.", hours: 3 },
    { title: "End-to-end tests", topics: ["Playwright", "Selectors", "Trace viewer"], task: "Automate the checkout happy path.", hours: 4 },
    { title: "Linting & formatting", topics: ["ESLint", "Prettier", "Husky"], task: "Add pre-commit hooks.", hours: 2 },
    { title: "Continuous integration", topics: ["GitHub Actions", "Caching", "Preview builds"], task: "Run lint, types and tests on every PR.", hours: 3 },
  ],
};
