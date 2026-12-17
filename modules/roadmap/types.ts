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

/** A milestone as authored inside a stage file (global numbering is derived). */
export interface DayDraft {
  title: string;
  topics: string[];
  task: string;
  hours: number;
}

export interface Day extends DayDraft {
  /** Global milestone number, 1-based across the entire roadmap. */
  day: number;
  /** Milestone number inside its stage, 1-based. */
  phaseDay: number;
  phaseSlug: string;
}

export interface PhaseProject {
  title: string;
  description: string;
  deliverables: string[];
}

export type Level = "Entry" | "Mid" | "Senior" | "Pro Max";

export interface PhaseDraft {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  /** Key into the icon registry (shared/lib/icons). */
  icon: string;
  accent: AccentColor;
  level: Level;
  years: string;
  skills: string[];
  outcomes: string[];
  /** Slugs of prerequisite stages. */
  prerequisites: string[];
  project: PhaseProject;
  resources: Resource[];
  days: DayDraft[];
}

export interface Phase extends Omit<PhaseDraft, "days"> {
  order: number;
  days: Day[];
  /** First and last global milestone number. */
  startDay: number;
  endDay: number;
  totalHours: number;
}
