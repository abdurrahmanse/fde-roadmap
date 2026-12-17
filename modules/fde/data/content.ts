export const fdePageCopy = {
  eyebrow: "The FDE Playbook",
  headlineLead: "What is a",
  headlineAccent: "Forward Deployed",
  headlineTail: "Engineer?",
  description:
    "Full-stack builder embedded alongside customers — from 48h MVPs to Pro Max scale.",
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
    title: "SWE vs. FDE vs. Solutions Engineer.",
    description: "Where a Forward Deployed Engineer sits across code, customer, and platform.",
  },
  sprintSection: {
    eyebrow: "Field Execution",
    title: "Inside a 2-week FDE deployment sprint.",
    description: "How ambiguous customer workflows ship cleanly into production.",
  },
  faqSection: {
    eyebrow: "FAQ",
    title: "Common questions.",
    description: "Direct answers on the 0–7 year path to Pro Max FDE.",
  },
  ctaLabel: "Explore 0–7yr Roadmap",
  ctaHref: "/roadmap",
};

export interface FdeHeroHighlight {
  label: string;
  icon: "zap" | "cloud" | "blocks";
}

export const fdeHeroHighlights: FdeHeroHighlight[] = [
  { label: "48h Client MVPs", icon: "zap" },
  { label: "Production VPC & AI", icon: "cloud" },
  { label: "Core SDK Leverage", icon: "blocks" },
];

export type FormulaTermId = "systems" | "customer" | "product" | "pro-max";

export interface FdeFormulaTerm {
  id: FormulaTermId;
  label: string;
  sub: string;
  icon: "cpu" | "compass" | "blocks" | "crown";
  detail: string;
  stack: string[];
  stages: { num: string; label: string; slug: string }[];
}

export const fdeFormulaTerms: FdeFormulaTerm[] = [
  {
    id: "systems",
    label: "Systems",
    sub: "Data, APIs, Cloud, AI",
    icon: "cpu",
    detail: "Own the entire stack inside strict enterprise VPCs, SQL warehouses, and AI evals.",
    stack: ["TypeScript", "Python", "PostgreSQL", "Docker / K8s", "AI Agents"],
    stages: [
      { num: "01", label: "Systems Core", slug: "engineering-core" },
      { num: "03", label: "Enterprise Data", slug: "enterprise-data" },
      { num: "05", label: "Cloud & VPC", slug: "cloud-deployment" },
    ],
  },
  {
    id: "customer",
    label: "Customer",
    sub: "Discovery & Field Speed",
    icon: "compass",
    detail: "Sit with operators, frame ROI in 1-page RFCs, and ship live prototypes in 48 hours.",
    stack: ["Workflow Shadowing", "1-Page RFC", "48h MVP", "Executive Sync"],
    stages: [
      { num: "02", label: "48h Prototyping", slug: "rapid-prototyping" },
      { num: "06", label: "Discovery & RFC", slug: "customer-discovery" },
    ],
  },
  {
    id: "product",
    label: "Product",
    sub: "SDKs & Platform Leverage",
    icon: "blocks",
    detail: "Turn repeated customer field work into reusable SDKs, connectors, and core templates.",
    stack: ["Reusable SDKs", "Connector Specs", "AI Eval Harness", "Multi-Tenant"],
    stages: [
      { num: "07", label: "AI Agents & Evals", slug: "ai-agents-evals" },
      { num: "09", label: "Product Loop", slug: "product-loop" },
    ],
  },
  {
    id: "pro-max",
    label: "Pro Max FDE",
    sub: "5–7+ Yr Compounding Impact",
    icon: "crown",
    detail: "Compound technical depth, customer ownership, and org leverage across flagship accounts.",
    stack: ["99.9% SLAs", "Staff Field Architecture", "Pod Mentoring", "Platform Multiplier"],
    stages: [
      { num: "08", label: "Reliability & SLAs", slug: "reliability-security" },
      { num: "10", label: "Pro Max FDE", slug: "principal-fde" },
    ],
  },
];

export interface FdePillar {
  step: string;
  title: string;
  text: string;
  output: string;
  stageSpan: string;
  href: string;
}

export const fdePillars: FdePillar[] = [
  {
    step: "01",
    title: "Discover",
    text: "Shadow real workflows and frame high-ROI problems in 1-page RFCs.",
    output: "1-Page RFC",
    stageSpan: "Stages 01–02 & 06",
    href: "/phases/customer-discovery",
  },
  {
    step: "02",
    title: "Deploy",
    text: "Ship APIs, SQL pipelines, VPCs, and evaluated AI agents straight into production.",
    output: "Live VPC + Evals",
    stageSpan: "Stages 03–05 & 07–08",
    href: "/phases/cloud-deployment",
  },
  {
    step: "03",
    title: "Productize",
    text: "Extract repeating client solutions into core SDKs that scale across every account.",
    output: "Core Platform SDK",
    stageSpan: "Stages 09–10",
    href: "/phases/product-loop",
  },
];

export interface FdeComparison {
  role: string;
  tag: string;
  focus: string;
  context: string;
  featured: boolean;
  traits: { label: string; active: boolean }[];
}

export const fdeComparisons: FdeComparison[] = [
  {
    role: "Software Engineer",
    tag: "Internal Core",
    focus: "Builds core platform features on an internal roadmap.",
    context: "Deeply focused inside the product engineering org.",
    featured: false,
    traits: [
      { label: "Production Code", active: true },
      { label: "Customer Embedded", active: false },
      { label: "Platform SDK Loop", active: true },
    ],
  },
  {
    role: "Forward Deployed Engineer",
    tag: "Pro Max Target",
    focus: "Ships tailored production outcomes directly alongside customers.",
    context: "Unites systems depth, field speed, and product feedback.",
    featured: true,
    traits: [
      { label: "Production Code", active: true },
      { label: "Customer Embedded", active: true },
      { label: "Platform SDK Loop", active: true },
    ],
  },
  {
    role: "Solutions Engineer",
    tag: "Pre-Sales POC",
    focus: "Runs technical demos and POCs during pre-sales.",
    context: "Hands off to delivery before long-term production ownership.",
    featured: false,
    traits: [
      { label: "Production Code", active: false },
      { label: "Customer Embedded", active: true },
      { label: "Platform SDK Loop", active: false },
    ],
  },
];

export interface RoleRadarPoint {
  axis: string;
  fde: number;
  swe: number;
  se: number;
}

export const roleRadarData: RoleRadarPoint[] = [
  { axis: "Systems", fde: 92, swe: 95, se: 58 },
  { axis: "Customer", fde: 94, swe: 35, se: 95 },
  { axis: "Build Speed", fde: 96, swe: 72, se: 70 },
  { axis: "Prod SLAs", fde: 90, swe: 88, se: 32 },
  { axis: "SDK Leverage", fde: 92, swe: 90, se: 28 },
];

export interface FieldSprintStep {
  step: string;
  window: string;
  title: string;
  output: string;
  icon: "compass" | "zap" | "shield-check" | "blocks";
  href: string;
}

export const fieldSprintSteps: FieldSprintStep[] = [
  {
    step: "01",
    window: "Days 01–02",
    title: "Shadow & RFC",
    output: "Signed scope & schema",
    icon: "compass",
    href: "/phases/customer-discovery",
  },
  {
    step: "02",
    window: "Days 03–05",
    title: "48h MVP & Data",
    output: "Live customer preview",
    icon: "zap",
    href: "/phases/rapid-prototyping",
  },
  {
    step: "03",
    window: "Days 06–08",
    title: "VPC, SSO & Evals",
    output: "Production rollout",
    icon: "shield-check",
    href: "/phases/reliability-security",
  },
  {
    step: "04",
    window: "Days 09–10",
    title: "Handover & SDK",
    output: "Reusable core PR",
    icon: "blocks",
    href: "/phases/product-loop",
  },
];

export const fdeCtaCopy = {
  eyebrow: "Ready to Deploy",
  title: "From Entry Dev to Pro Max FDE.",
  description: "10 structured stages, 60 milestones, and live telemetry across 0–7 years.",
  primaryLabel: "Explore 0–7yr Roadmap",
  primaryHref: "/roadmap",
  secondaryLabel: "Track My Readiness",
  secondaryHref: "/progress",
};
