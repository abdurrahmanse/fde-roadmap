"use client";

import { toast } from "sonner";
import { useMounted } from "@/shared/lib/use-mounted";
import { useProgress } from "@/modules/progress/store";
import { phases } from "@/modules/roadmap/data";
import { launchPhaseConfetti } from "@/shared/lib/confetti";
import type { Day } from "@/modules/roadmap/types";
import { DayChecklistItem } from "./day-checklist-item";

export function DayChecklist({ days }: { days: Day[] }) {
  const completed = useProgress((s) => s.completed);
  const toggleDay = useProgress((s) => s.toggleDay);
  const mounted = useMounted();
  const activeCompleted = mounted ? completed : [];

  const onToggle = (day: Day) => {
    const wasDone = activeCompleted.includes(day.day);
    toggleDay(day.day);
    if (wasDone) return;
    const phase = phases.find((p) => p.slug === day.phaseSlug)!;
    if (phase.days.every((d) => d.day === day.day || activeCompleted.includes(d.day))) {
      toast.success(`Stage complete: ${phase.title}`);
      void launchPhaseConfetti();
    } else {
      toast(`Milestone #${day.day} complete`);
    }
  };

  return (
    <ol className="glass divide-y divide-line overflow-hidden rounded-2xl">
      {days.map((day) => (
        <DayChecklistItem
          key={day.day}
          day={day}
          done={activeCompleted.includes(day.day)}
          onToggle={onToggle}
        />
      ))}
    </ol>
  );
}
