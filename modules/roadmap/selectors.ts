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
  accent: p.accent,
  level: p.level,
  order: p.order,
}));

/** Skill proficiency a learner should hold after finishing each phase (0-100). Used by the radar chart. */
export const skillAreas = [
  { area: "HTML / CSS", key: "web-foundations", target: 95 },
  { area: "JavaScript", key: "javascript-core", target: 92 },
  { area: "TypeScript", key: "typescript", target: 88 },
  { area: "React", key: "react", target: 90 },
  { area: "Full-stack", key: "nextjs", target: 82 },
  { area: "UI / Design", key: "design-systems", target: 86 },
  { area: "Data & APIs", key: "data-apis", target: 80 },
  { area: "Testing", key: "testing-quality", target: 78 },
  { area: "Performance", key: "performance-production", target: 76 },
  { area: "FDE Craft", key: "fde-craft", target: 74 },
];
