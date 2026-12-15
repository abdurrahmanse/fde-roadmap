export const siteConfig = {
  name: "FDE Roadmap",
  tagline: "From junior developer to forward deployed frontend engineer.",
  description: "A simple, day-by-day roadmap from junior software engineer to frontend and forward deployed engineer.",
  url: "https://fde-roadmap.vercel.app",
};

export const navItems = [
  { href: "/roadmap", label: "Roadmap" },
  { href: "/fde", label: "What is FDE?" },
  { href: "/progress", label: "Progress" },
] as const;
