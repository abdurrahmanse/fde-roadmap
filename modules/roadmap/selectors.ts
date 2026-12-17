import { phases } from "./data";
import type { Resource } from "./types";

export interface FlatResource extends Resource {
  phaseSlug: string;
  phaseTitle: string;
}

export const allResources: FlatResource[] = phases.flatMap((p) =>
  p.resources.map((r) => ({ ...r, phaseSlug: p.slug, phaseTitle: p.title })),
);

export const allProjects = phases.map((p) => ({
  ...p.project,
  phaseSlug: p.slug,
  phaseTitle: p.title,
  level: p.level,
  order: p.order,
}));

/** Pro Max FDE skill profile across all 10 field disciplines (0-100). */
export const skillAreas = [
  { area: "Systems", key: "engineering-core", target: 94 },
  { area: "Rapid MVP", key: "rapid-prototyping", target: 92 },
  { area: "Data & SQL", key: "enterprise-data", target: 90 },
  { area: "APIs & SSO", key: "system-integration", target: 88 },
  { area: "Cloud / IaC", key: "cloud-deployment", target: 86 },
  { area: "Discovery", key: "customer-discovery", target: 88 },
  { area: "AI Agents", key: "ai-agents-evals", target: 90 },
  { area: "Security", key: "reliability-security", target: 84 },
  { area: "SDK Loop", key: "product-loop", target: 86 },
  { area: "Leadership", key: "principal-fde", target: 82 },
];
