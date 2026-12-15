"use client";

import CountUp from "react-countup";
import { Tile } from "@/shared/ui/tile";
import { allProjects, allResources } from "@/modules/roadmap/selectors";
import { phases, totalDays, totalHours } from "@/modules/roadmap/data";

const stats = [
  { value: phases.length, label: "Phases" },
  { value: totalDays, label: "Days" },
  { value: totalHours, label: "Hours of practice" },
  { value: allProjects.length, label: "Projects" },
  { value: allResources.length, label: "Curated resources" },
];

export function StatsStrip() {
  return (
    <Tile tone="parchment" className="py-14">
      <dl className="grid grid-cols-2 gap-y-10 text-center md:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="t-hero">
              <CountUp end={s.value} duration={1.6} enableScrollSpy scrollSpyOnce />
            </dd>
            <dt className="t-caption mt-1 text-fg-muted">{s.label}</dt>
          </div>
        ))}
      </dl>
    </Tile>
  );
}
