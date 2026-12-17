import { phases } from "./index";
import type { TrackFilter } from "./tracks";
import type { Level } from "../types";

export const roadmapHeroCopy = {
  eyebrow: "0–7 Year FDE Blueprint",
  titlePrefix: "Entry Dev to ",
  titleHighlight: "Pro Max FDE.",
  description:
    "Ten stages, sixty field milestones, and ten live missions—structured from CLI fundamentals to Principal customer-facing architecture.",
};

export interface TierLadderSpec {
  id: Exclude<TrackFilter, "all">;
  level: Level;
  years: string;
  motto: string;
  icon: "terminal" | "database" | "bot" | "crown";
  stageRange: string;
  featured?: boolean;
}

export const tierLadderSpecs: TierLadderSpec[] = [
  {
    id: "entry",
    level: "Entry",
    years: "Yr 0–1",
    motto: "Ship Fast",
    icon: "terminal",
    stageRange: "Stages 01–02",
  },
  {
    id: "mid",
    level: "Mid",
    years: "Yr 1–3",
    motto: "Integrate Deep",
    icon: "database",
    stageRange: "Stages 03–05",
  },
  {
    id: "senior",
    level: "Senior",
    years: "Yr 3–5",
    motto: "Own Production",
    icon: "bot",
    stageRange: "Stages 06–08",
  },
  {
    id: "pro-max",
    level: "Pro Max",
    years: "Yr 5–7+",
    motto: "Multiply Org",
    icon: "crown",
    stageRange: "Stages 09–10",
    featured: true,
  },
];

export const explorerSectionCopy = {
  eyebrow: "Interactive Blueprint",
  title: "Explore every stage & mission.",
  description: "Switch seamlessly between Bento cards, prerequisite topology, and shipped field deliverables.",
};

export const breakdownSectionCopy = {
  eyebrow: "Curriculum Telemetry",
  title: "Effort distribution & field cadence.",
  description: "Balanced build hours across four compounding FDE career tiers.",
};

export interface CadenceRule {
  id: string;
  metric: string;
  label: string;
  detail: string;
  icon: "zap" | "target" | "layers" | "trending-up";
}

export const cadenceRules: CadenceRule[] = [
  {
    id: "mvp-loop",
    metric: "48h",
    label: "MVP Loop",
    detail: "Prototype with real schemas",
    icon: "zap",
  },
  {
    id: "shipped-missions",
    metric: "10",
    label: "Field Missions",
    detail: "Production capstones",
    icon: "target",
  },
  {
    id: "daily-specs",
    metric: "60",
    label: "Milestone Specs",
    detail: "Hands-on builds & audits",
    icon: "layers",
  },
  {
    id: "compounding",
    metric: "0–7y",
    label: "Compounding",
    detail: "Code → Client → Org",
    icon: "trending-up",
  },
];

export interface TierEffortPoint {
  tier: Level;
  years: string;
  hours: number;
  milestones: number;
  stages: number;
}

export function getTierEffortData(): TierEffortPoint[] {
  return tierLadderSpecs.map((spec) => {
    const matching = phases.filter((p) => p.level === spec.level);
    return {
      tier: spec.level,
      years: spec.years,
      hours: matching.reduce((sum, p) => sum + p.totalHours, 0),
      milestones: matching.reduce((sum, p) => sum + p.days.length, 0),
      stages: matching.length,
    };
  });
}
