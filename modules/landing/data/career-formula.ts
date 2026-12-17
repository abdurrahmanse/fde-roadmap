export interface CareerCurvePoint {
  year: string;
  tier: string;
  systems: number;
  customer: number;
  leverage: number;
}

export const careerCurveData: CareerCurvePoint[] = [
  { year: "Yr 0", tier: "Entry", systems: 18, customer: 8, leverage: 5 },
  { year: "Yr 1", tier: "Entry", systems: 42, customer: 26, leverage: 16 },
  { year: "Yr 2", tier: "Mid", systems: 62, customer: 46, leverage: 28 },
  { year: "Yr 3", tier: "Mid", systems: 76, customer: 64, leverage: 42 },
  { year: "Yr 4", tier: "Senior", systems: 85, customer: 78, leverage: 60 },
  { year: "Yr 5", tier: "Senior", systems: 90, customer: 86, leverage: 74 },
  { year: "Yr 6", tier: "Pro Max", systems: 93, customer: 92, leverage: 88 },
  { year: "Yr 7+", tier: "Pro Max", systems: 96, customer: 96, leverage: 98 },
];

export interface CareerTier {
  level: "Entry" | "Mid" | "Senior" | "Pro Max";
  years: string;
  formula: string;
  stages: string;
  focus: string;
  href: string;
  icon: "terminal" | "database" | "bot" | "crown";
  featured?: boolean;
}

export const careerTiers: CareerTier[] = [
  {
    level: "Entry",
    years: "Yr 0–1",
    formula: "Ship Fast",
    stages: "Stages 01–02",
    focus: "CLI speed + 48h client MVPs",
    href: "/phases/engineering-core",
    icon: "terminal",
  },
  {
    level: "Mid",
    years: "Yr 1–3",
    formula: "Integrate Deep",
    stages: "Stages 03–05",
    focus: "Enterprise SQL, SSO & VPCs",
    href: "/phases/enterprise-data",
    icon: "database",
  },
  {
    level: "Senior",
    years: "Yr 3–5",
    formula: "Own Production",
    stages: "Stages 06–08",
    focus: "Discovery, AI Agents & SLAs",
    href: "/phases/customer-discovery",
    icon: "bot",
  },
  {
    level: "Pro Max",
    years: "Yr 5–7+",
    formula: "Multiply Org",
    stages: "Stages 09–10",
    focus: "Platform SDKs & Staff pods",
    href: "/phases/product-loop",
    icon: "crown",
    featured: true,
  },
];

export const formulaSectionCopy = {
  eyebrow: "The 0–7 Year Formula",
  title: "How an Entry Dev becomes a Pro Max FDE.",
  description:
    "Years 0–1 optimize for build speed. Years 1–5 compound customer & cloud depth. Years 5–7+ multiply the entire platform.",
};
