export type NavIconKey = "compass" | "cpu" | "bar-chart";

export const siteConfig = {
  name: "FDE Roadmap",
  shortName: "FDE Roadmap",
  tagline: "0–7 Year Formula: Entry Developer to Pro Max Forward Deployed Engineer.",
  description:
    "A 10-stage, 60-milestone roadmap taking entry-level developers to Pro Max Forward Deployed Engineers (5–7+ yrs): systems, SQL, SSO/APIs, cloud VPCs, AI agents, and platform leverage.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fde-roadmap.vercel.app",
  author: "FDE Roadmap",
  locale: "en_US",
  category: "Education",
  keywords: [
    "Forward Deployed Engineer",
    "FDE Roadmap",
    "Forward Deployed Engineer Career Path",
    "Entry to Staff FDE",
    "Customer Engineering",
    "Enterprise Integration",
    "AI Agents & Evals",
    "Cloud VPC Deployment",
    "Platform SDK Engineering",
    "Technical Discovery",
  ],
};

export const navItems: readonly { href: string; label: string; icon: NavIconKey }[] = [
  { href: "/roadmap", label: "Roadmap", icon: "compass" },
  { href: "/fde", label: "What is FDE?", icon: "cpu" },
  { href: "/progress", label: "Readiness", icon: "bar-chart" },
];
