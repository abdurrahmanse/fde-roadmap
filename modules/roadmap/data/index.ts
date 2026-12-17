import type { Day, Phase, PhaseDraft } from "../types";
import { engineeringCore } from "./phases/01-engineering-core";
import { rapidPrototyping } from "./phases/02-rapid-prototyping";
import { enterpriseData } from "./phases/03-enterprise-data";
import { systemIntegration } from "./phases/04-system-integration";
import { cloudDeployment } from "./phases/05-cloud-deployment";
import { customerDiscovery } from "./phases/06-customer-discovery";
import { aiAgentsEvals } from "./phases/07-ai-agents-evals";
import { reliabilitySecurity } from "./phases/08-reliability-security";
import { productLoop } from "./phases/09-product-loop";
import { principalFde } from "./phases/10-principal-fde";

const drafts: PhaseDraft[] = [
  engineeringCore,
  rapidPrototyping,
  enterpriseData,
  systemIntegration,
  cloudDeployment,
  customerDiscovery,
  aiAgentsEvals,
  reliabilitySecurity,
  productLoop,
  principalFde,
];

function build(): Phase[] {
  let cursor = 0;
  return drafts.map((draft, index) => {
    const days: Day[] = draft.days.map((d, i) => ({
      ...d,
      day: cursor + i + 1,
      phaseDay: i + 1,
      phaseSlug: draft.slug,
    }));
    const startDay = cursor + 1;
    cursor += days.length;
    return {
      ...draft,
      order: index + 1,
      days,
      startDay,
      endDay: cursor,
      totalHours: days.reduce((sum, d) => sum + d.hours, 0),
    };
  });
}

export const phases: Phase[] = build();

export const allDays: Day[] = phases.flatMap((p) => p.days);

export const totalDays = allDays.length;
export const totalHours = phases.reduce((s, p) => s + p.totalHours, 0);

export function getPhase(slug: string): Phase | undefined {
  return phases.find((p) => p.slug === slug);
}

export function getAdjacentPhases(slug: string) {
  const i = phases.findIndex((p) => p.slug === slug);
  return { prev: phases[i - 1], next: phases[i + 1] };
}
