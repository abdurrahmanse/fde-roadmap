export const fdePageCopy = {
  eyebrow: "The Role",
  headlineLead: "What is a",
  headlineAccent: "Forward Deployed",
  headlineTail: "Engineer?",
  description: "Full-stack builder embedded alongside customers — from 48h MVPs to Pro Max scale.",
  heroImage: {
    src: "/images/fde.jpg",
    alt: "Two glass islands connected by a luminous bridge",
  },
  formula: [
    { label: "Systems", sub: "Data, APIs, Cloud, AI" },
    { label: "Customer", sub: "Discovery & Field Speed" },
    { label: "Product", sub: "SDKs & Platform Leverage" },
  ],
  formulaResult: {
    label: "Pro Max FDE",
    sub: "5–7+ Yr Compounding Impact",
  },
  comparisonSection: {
    eyebrow: "Role Comparison",
    title: "How FDE differs",
  },
  faqSection: {
    eyebrow: "FAQ",
    title: "Common questions",
  },
  ctaLabel: "Explore the 0–7yr roadmap",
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
    text: "Shadow real workflows and frame high-ROI problems in 1-page RFCs.",
  },
  {
    step: "02",
    title: "Deploy",
    text: "Ship APIs, SQL pipelines, VPCs, and evaluated AI agents straight into production.",
  },
  {
    step: "03",
    title: "Productize",
    text: "Extract repeating client solutions into core SDKs that scale across every account.",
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
    focus: "Builds core platform features on an internal roadmap.",
    context: "Deeply focused inside the product engineering org.",
    featured: false,
  },
  {
    role: "Forward Deployed Engineer",
    focus: "Ships tailored production outcomes directly alongside customers.",
    context: "Unites systems depth, field speed, and product feedback.",
    featured: true,
  },
  {
    role: "Solutions Engineer",
    focus: "Runs technical demos and POCs during pre-sales.",
    context: "Hands off to delivery before long-term production ownership.",
    featured: false,
  },
];
