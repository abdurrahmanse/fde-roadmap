import type { PhaseDraft } from "../../types";

export const principalFde: PhaseDraft = {
  slug: "principal-fde",
  title: "Principal FDE Leadership",
  shortTitle: "Staff",
  tagline: "Architect multi-account platforms & multiply FDE pods.",
  summary: "Executive technical advisory, multi-account system architecture, mentoring, and org playbooks.",
  icon: "crown",
  accent: "crimson",
  level: "Pro Max",
  years: "Yr 6–7+",
  skills: ["Multi-Account Arch", "C-Suite Advisory", "Pod Leadership", "Playbooks", "Strategic Leverage"],
  outcomes: [
    "Architect complex enterprise rollouts across 10+ teams",
    "Serve as trusted technical advisor to VP/CTO stakeholders",
    "Scale an entire FDE org through playbooks, mentorship, and standards",
  ],
  prerequisites: ["product-loop"],
  project: {
    title: "Enterprise FDE Playbook & Reference Arch",
    description: "Author the end-to-end deployment playbook, architecture standards, and pod onboarding kit.",
    deliverables: ["Reference architecture", "30-day FDE onboarding", "Exec deck"],
  },
  resources: [
    { title: "Staff Engineer: Leadership beyond the management track", url: "https://staffeng.com/book", kind: "book", free: false },
    { title: "Palantir — Forward Deployed Engineering", url: "https://www.palantir.com/careers/", kind: "docs", free: true },
    { title: "Will Larson — An Elegant Puzzle", url: "https://lethain.com/elegant-puzzle/", kind: "book", free: false },
  ],
  days: [
    { title: "Multi-account enterprise design", topics: ["Cross-org auth", "Data federation", "Governance"], task: "Design a multi-region federation blueprint for 50k users.", hours: 4 },
    { title: "C-suite technical advisory", topics: ["Build vs buy", "Risk framing", "Trust"], task: "Lead a simulated CTO architecture review & Q&A.", hours: 3 },
    { title: "Staffing & unblocking FDE pods", topics: ["Pairing", "Design reviews", "Force multiplication"], task: "Review and elevate two junior FDE deployment RFCs.", hours: 3 },
    { title: "Building repeatable field playbooks", topics: ["Checklists", "Kill criteria", "Handoffs"], task: "Codify a Day-1 to Go-Live customer launch playbook.", hours: 3 },
    { title: "Commercial & strategic leverage", topics: ["Expansion paths", "Renewal metrics", "Account strategy"], task: "Map technical adoption milestones to account expansion.", hours: 3 },
    { title: "Pro Max FDE capstone defense", topics: ["Architecture", "Live demo", "Org impact"], task: "Present your complete 0–7yr FDE portfolio & playbook.", hours: 4 },
  ],
};
