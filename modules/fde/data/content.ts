export const fdePageCopy = {
  eyebrow: "The Role",
  headlineLead: "What is a",
  headlineAccent: "Forward Deployed",
  headlineTail: "Engineer?",
  description:
    "An engineer embedded alongside the customer — uniting deep frontend craft, product sense, and end-to-end ownership.",
  heroImage: {
    src: "/images/fde.jpg",
    alt: "Two glass islands connected by a luminous bridge",
  },
  comparisonSection: {
    eyebrow: "Role Comparison",
    title: "How FDE differs",
  },
  faqSection: {
    eyebrow: "FAQ",
    title: "Common questions",
  },
  ctaLabel: "Explore the 10-phase roadmap",
  ctaHref: "/roadmap",
};

export interface FdePillar {
  step: string;
  title: string;
  text: string;
}

export const fdePillars: FdePillar[] = [
  {
    step: "01",
    title: "Discover",
    text: "Sit with customers, cut through ambiguity, and frame the real problem worth solving.",
  },
  {
    step: "02",
    title: "Build & Ship",
    text: "Prototype, integrate APIs and AI workflows, and deliver production software fast.",
  },
  {
    step: "03",
    title: "Feed Back",
    text: "Turn field insights into reusable product capabilities that scale across every customer.",
  },
];

export interface FdeComparison {
  role: string;
  focus: string;
  context: string;
  featured: boolean;
}

export const fdeComparisons: FdeComparison[] = [
  {
    role: "Software Engineer",
    focus: "Builds core platform features for all users on an internal roadmap.",
    context: "Optimized for long-term architecture inside the product org.",
    featured: false,
  },
  {
    role: "Forward Deployed Engineer",
    focus: "Ships tailored production outcomes directly alongside customers.",
    context: "Bridges customer discovery, full-stack frontend craft, and product feedback.",
    featured: true,
  },
  {
    role: "Solutions Engineer",
    focus: "Runs technical demos, proofs of concept, and scoping during pre-sales.",
    context: "Focused on closing adoption before handoff to delivery teams.",
    featured: false,
  },
];
