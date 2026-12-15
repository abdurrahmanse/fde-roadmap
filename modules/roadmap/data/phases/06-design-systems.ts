import type { PhaseDraft } from "../../types";

export const designSystems: PhaseDraft = {
  slug: "design-systems",
  title: "Design Systems & UI Craft",
  tagline: "Beautiful, accessible, consistent interfaces.",
  summary:
    "Tailwind, Radix primitives, theming tokens, motion and accessibility: build UI that feels professional by default.",
  icon: "palette",
  accent: "pink",
  level: "Intermediate",
  skills: ["Tailwind CSS", "Radix UI", "Design tokens", "Motion", "WCAG accessibility"],
  outcomes: [
    "Build a themeable component library on Radix primitives",
    "Apply design tokens for light, dark and brand themes",
    "Ship interfaces that pass WCAG AA",
  ],
  prerequisites: ["web-foundations", "react"],
  project: {
    title: "Glass Component Library",
    description:
      "A documented library of 15 accessible components with dark mode, theming and Storybook-style demos.",
    deliverables: ["Token system", "Radix-based primitives", "Axe-clean pages"],
  },
  resources: [
    { title: "Radix UI Primitives", url: "https://www.radix-ui.com/primitives", kind: "docs", free: true },
    { title: "Tailwind CSS Docs", url: "https://tailwindcss.com/docs", kind: "docs", free: true },
    { title: "Inclusive Components", url: "https://inclusive-components.design", kind: "book", free: true },
    { title: "Refactoring UI", url: "https://www.refactoringui.com", kind: "book", free: false },
  ],
  days: [
    { title: "Design fundamentals", topics: ["Spacing", "Hierarchy", "Color & contrast"], task: "Redesign a cluttered page using a spacing scale.", hours: 3 },
    { title: "Tailwind CSS", topics: ["Utility-first", "Variants", "Theme config"], task: "Rebuild the landing page with Tailwind.", hours: 3 },
    { title: "Radix primitives", topics: ["Dialog", "Dropdown", "Tabs"], task: "Wrap three Radix primitives in styled components.", hours: 3 },
    { title: "Design tokens & theming", topics: ["CSS variables", "Dark mode", "Accent themes"], task: "Implement light / dark plus 3 accent themes.", hours: 3 },
    { title: "Motion", topics: ["Transitions", "Framer Motion", "Reduced motion"], task: "Add purposeful micro-interactions respecting prefers-reduced-motion.", hours: 3 },
    { title: "Accessibility audit", topics: ["Keyboard", "ARIA", "axe & screen readers"], task: "Audit and fix your library to WCAG AA.", hours: 4 },
  ],
};
