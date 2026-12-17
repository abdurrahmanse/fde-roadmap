import type { PhaseDraft } from "../../types";

export const customerDiscovery: PhaseDraft = {
  slug: "customer-discovery",
  title: "Discovery & Scoping",
  shortTitle: "Scope",
  tagline: "Turn messy executive pain into a 2-week win.",
  summary: "Embedded field discovery, problem framing, ROI sizing, and sharp milestone scoping.",
  icon: "compass",
  accent: "amber",
  level: "Senior",
  years: "Yr 3–3.5",
  skills: ["Discovery Calls", "Problem Framing", "2-Week Scoping", "ROI Modeling", "Technical Writing"],
  outcomes: [
    "Uncover the real bottleneck behind what clients ask for",
    "Write 1-page RFCs that align execs and engineers",
    "De-risk deployments with razor-sharp 2-week milestones",
  ],
  prerequisites: ["system-integration"],
  project: {
    title: "Field Architecture & ROI Blueprint",
    description: "Run simulated stakeholder discovery and author a scoped 14-day deployment plan.",
    deliverables: ["1-page RFC", "Data-flow diagram", "Measured ROI target"],
  },
  resources: [
    { title: "The Mom Test", url: "https://www.momtestbook.com", kind: "book", free: false },
    { title: "Google Technical Writing", url: "https://developers.google.com/tech-writing", kind: "course", free: true },
    { title: "Stripe — Architecture Design Docs", url: "https://increment.com", kind: "docs", free: true },
  ],
  days: [
    { title: "Shadowing real workflows", topics: ["User interviews", "Workarounds", "Pain signals"], task: "Map an operator's actual 12-step manual workflow.", hours: 3 },
    { title: "Separating symptom from root", topics: ["5 Whys", "Data bottlenecks", "Scope traps"], task: "Reframe a vague feature request into a measurable problem.", hours: 3 },
    { title: "Writing crisp 1-page RFCs", topics: ["Constraints", "Trade-offs", "Non-goals"], task: "Author a 1-page architecture memo with clear non-goals.", hours: 3 },
    { title: "2-week milestone slicing", topics: ["Thin vertical slice", "Day-5 demo", "Fallbacks"], task: "Slice a 3-month ask into three 2-week value drops.", hours: 3 },
    { title: "Quantifying business ROI", topics: ["Hours saved", "Error rate", "Adoption KPIs"], task: "Instrument telemetry proving workflow time reduction.", hours: 3 },
    { title: "Executive & field demos", topics: ["Storytelling", "Objection handling", "Next steps"], task: "Deliver a 5-minute executive readout with live metrics.", hours: 3 },
  ],
};
