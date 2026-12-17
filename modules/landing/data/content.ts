import { phases, totalDays } from "@/modules/roadmap/data";

export const heroContent = {
  eyebrow: `${totalDays} Days · ${phases.length} Phases · Junior to FDE`,
  headlineLead: "Become a",
  headlineAccent: "Forward Deployed",
  headlineTail: "Frontend Engineer.",
  description:
    "A focused, day-by-day path from junior developer to shipping production frontend systems side by side with customers.",
  secondaryCta: {
    label: "View Dependency Graph",
    href: "/roadmap?view=graph",
  },
  showcase: {
    windowTitle: "fde-roadmap · interactive-curriculum",
    badgeText: `${totalDays}d`,
    imageSrc: "/images/hero.jpg",
    imageAlt: "Luminous frosted glass staircase rising into light",
    routeCaption: "01 Web Foundations → 10 The FDE Craft",
    anchorLabel: `Explore ${phases.length} Phases ↓`,
    anchorHref: "#journey",
  },
};

export const journeySectionCopy = {
  eyebrow: "The Journey",
  title: "Ten phases. Engineered for momentum.",
  description: "Filter by track, preview every capstone build, and jump straight into any phase.",
};

export const fdeTeaserContent = {
  eyebrow: "The Destination",
  title: "The engineer who sits next to the customer.",
  description:
    "Forward Deployed Engineers bridge product and reality — discovering real problems, shipping fast in production, and owning outcomes end to end.",
  ctaLabel: "What is an FDE?",
  ctaHref: "/fde",
  imageSrc: "/images/fde.jpg",
  imageAlt: "Two glass islands connected by a luminous bridge",
};

export const finalCtaContent = {
  eyebrow: "One day at a time",
  title: "Start with Day 1. Watch the path light up.",
  description:
    "Check off each practice task as you go. Your progress stays private in your browser.",
  secondaryLabel: "View Progress",
  secondaryHref: "/progress",
};
