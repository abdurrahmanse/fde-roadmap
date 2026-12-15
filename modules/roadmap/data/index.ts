import type { Day, Phase, PhaseDraft } from "../types";
import { webFoundations } from "./phases/01-web-foundations";
import { javascriptCore } from "./phases/02-javascript-core";
import { typescript } from "./phases/03-typescript";
import { react } from "./phases/04-react";
import { nextjs } from "./phases/05-nextjs";
import { designSystems } from "./phases/06-design-systems";
import { dataApis } from "./phases/07-data-apis";
import { testingQuality } from "./phases/08-testing-quality";
import { performanceProduction } from "./phases/09-performance-production";
import { fdeCraft } from "./phases/10-fde-craft";

const drafts: PhaseDraft[] = [
  webFoundations,
  javascriptCore,
  typescript,
  react,
  nextjs,
  designSystems,
  dataApis,
  testingQuality,
  performanceProduction,
  fdeCraft,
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
