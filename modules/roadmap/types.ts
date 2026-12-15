export type AccentColor =
  | "indigo"
  | "violet"
  | "cyan"
  | "teal"
  | "crimson"
  | "amber"
  | "grass"
  | "orange"
  | "pink"
  | "blue";

export type ResourceKind = "docs" | "course" | "video" | "book" | "tool";

export interface Resource {
  title: string;
  url: string;
  kind: ResourceKind;
  free: boolean;
}

/** A day as authored inside a phase file (global numbering is derived). */
export interface DayDraft {
  title: string;
  topics: string[];
  task: string;
  hours: number;
}

export interface Day extends DayDraft {
  /** Global day number, 1-based across the entire roadmap. */
  day: number;
  /** Day number inside its phase, 1-based. */
  phaseDay: number;
  phaseSlug: string;
}

export interface PhaseProject {
  title: string;
  description: string;
  deliverables: string[];
}

export type Level = "Beginner" | "Intermediate" | "Advanced";

export interface PhaseDraft {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  /** Key into the icon registry (shared/lib/icons). */
  icon: string;
  accent: AccentColor;
  level: Level;
  skills: string[];
  outcomes: string[];
  /** Slugs of phases that should be done first. */
  prerequisites: string[];
  project: PhaseProject;
  resources: Resource[];
  days: DayDraft[];
}

export interface Phase extends Omit<PhaseDraft, "days"> {
  order: number;
  days: Day[];
  /** First and last global day number. */
  startDay: number;
  endDay: number;
  totalHours: number;
}
