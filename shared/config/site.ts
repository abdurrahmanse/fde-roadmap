export type NavIconKey = "compass" | "cpu" | "bar-chart";

export const siteConfig = {
  name: "FDE Roadmap",
  shortName: "FDE Roadmap",
  tagline: "From junior developer to forward deployed frontend engineer.",
  description:
    "A 60-day, 10-phase interactive roadmap taking junior developers to confident Frontend & Forward Deployed Engineers (FDE) with real capstone builds.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fde-roadmap.vercel.app",
  author: "FDE Roadmap",
  locale: "en_US",
  category: "Education",
  keywords: [
    "Forward Deployed Engineer",
    "FDE Roadmap",
    "Frontend Engineer Roadmap",
    "Junior Developer Roadmap",
    "React Roadmap",
    "Next.js Roadmap",
    "TypeScript Roadmap",
    "Design Systems",
    "Customer Engineering",
    "AI Integration Engineering",
  ],
};

export const navItems: readonly { href: string; label: string; icon: NavIconKey }[] = [
  { href: "/roadmap", label: "Roadmap", icon: "compass" },
  { href: "/fde", label: "What is FDE?", icon: "cpu" },
  { href: "/progress", label: "Progress", icon: "bar-chart" },
];
