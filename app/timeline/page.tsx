import type { Metadata } from "next";
import { Tile } from "@/shared/ui/tile";
import { PageHeader } from "@/shared/ui/page-header";
import { DayChecklist } from "@/modules/timeline/components/day-checklist";
import { phases, totalDays } from "@/modules/roadmap/data";

export const metadata: Metadata = { title: "Day by Day", description: "Every day of the roadmap in order." };

export default function TimelinePage() {
  return (
    <>
      <Tile tone="parchment" className="pt-16 pb-14">
        <PageHeader eyebrow="Day by day" title={`${totalDays} days, one task at a time.`} description="Work top to bottom. Check each day off to track your progress." />
      </Tile>
      {phases.map((phase, i) => (
        <Tile key={phase.slug} tone={i % 2 === 0 ? "light" : "parchment"} className="py-14">
          <div className="mb-6">
            <p className="t-caption text-fg-muted">Phase {String(phase.order).padStart(2, "0")} · Days {phase.startDay}–{phase.endDay}</p>
            <h2 className="t-display-md">{phase.title}</h2>
          </div>
          <DayChecklist days={phase.days} />
        </Tile>
      ))}
    </>
  );
}
