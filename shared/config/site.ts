export const siteConfig = {
  name: "FDE Roadmap",
  tagline: "From junior developer to forward deployed frontend engineer.",
  description:
    "A day-by-day, interactive roadmap that takes a junior software engineer to a confident frontend and forward deployed engineer.",
  url: "https://fde-roadmap.vercel.app",
};

export const navItems = [
  { href: "/roadmap", label: "Roadmap" },
  { href: "/phases", label: "Phases" },
  { href: "/timeline", label: "Day by Day" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/resources", label: "Resources" },
  { href: "/fde", label: "What is FDE?" },
  { href: "/progress", label: "Progress" },
] as const;
