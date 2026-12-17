import { phases } from "@/modules/roadmap/data";

export const heroContent = {
  eyebrow: "0–7 Year Formula · Entry to Pro Max",
  headlineLead: "Zero to",
  headlineAccent: "Pro Max Forward Deployed",
  headlineTail: "Engineer.",
  description:
    "The 10-stage field formula — from entry builds to principal multi-account architecture.",
  secondaryCta: {
    label: "Dependency Graph",
    href: "/roadmap?view=graph",
  },
  capabilities: [
    { icon: "code", label: "Entry → Pro Max (0–7y)" },
    { icon: "git-branch", label: "10 Field Stages" },
    { icon: "sparkles", label: "60 Milestones & Missions" },
  ] as const,
  ladder: [
    { level: "Entry", years: "Yr 0–1" },
    { level: "Mid", years: "Yr 1–3" },
    { level: "Senior", years: "Yr 3–5" },
    { level: "Pro Max", years: "Yr 5–7+" },
  ],
  showcase: {
    windowTitle: "fde-roadmap · 0-7yr-formula",
    badgeText: "0→7y",
    imageSrc: "/images/hero.jpg",
    imageAlt: "Luminous frosted glass staircase rising into light",
    routeCaption: "01 Core → 10 Principal FDE",
    anchorLabel: `Explore ${phases.length} Stages ↓`,
    anchorHref: "#journey",
  },
};

export const journeySectionCopy = {
  eyebrow: "10-Stage Matrix",
  title: "Every stage from Entry to Pro Max.",
  description: "Filter by career tier, inspect field missions, and jump straight into any stage.",
};

export const fdeTeaserContent = {
  eyebrow: "The FDE Formula",
  title: "Embedded where code meets customers.",
  description:
    "An FDE unites systems engineering, rapid delivery, and executive discovery to turn complex enterprise problems into live software.",
  highlights: [
    "Discover real pain on site with customers",
    "Deploy APIs, VPCs & AI agents fast",
    "Turn field learnings into core product",
  ],
  ctaLabel: "How FDE Works",
  ctaHref: "/fde",
  imageSrc: "/images/fde.jpg",
  imageAlt: "Two glass islands connected by a luminous bridge",
};

export const finalCtaContent = {
  eyebrow: "Begin Today",
  title: "Start at Stage 01. Build to Pro Max.",
  description:
    "Track all 60 field milestones and watch your FDE readiness radar expand in real time.",
  trustPoints: [
    { icon: "shield", label: "100% Local & Private" },
    { icon: "zap", label: "Zero Account Needed" },
    { icon: "trophy", label: "0–7yr Skill Radar" },
  ] as const,
  secondaryLabel: "Readiness Radar",
  secondaryHref: "/progress",
};
