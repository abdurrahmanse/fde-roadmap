"use client";

import { Checkbox } from "radix-ui";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { useProgress } from "@/modules/progress/store";
import { phases } from "@/modules/roadmap/data";
import { cn } from "@/shared/lib/cn";
import type { Day } from "@/modules/roadmap/types";

async function celebrate() {
  const { default: confetti } = await import("canvas-confetti");
  confetti({ particleCount: 90, spread: 70, origin: { y: 0.7 }, colors: ["#0066cc", "#2997ff", "#ffffff"] });
}

export function DayChecklist({ days }: { days: Day[] }) {
  const completed = useProgress((s) => s.completed);
  const toggleDay = useProgress((s) => s.toggleDay);

  const onToggle = (day: Day) => {
    const wasDone = completed.includes(day.day);
    toggleDay(day.day);
    if (wasDone) return;
    const phase = phases.find((p) => p.slug === day.phaseSlug)!;
    const phaseDone = phase.days.every((d) => d.day === day.day || completed.includes(d.day));
    if (phaseDone) {
      toast.success(`Phase complete: ${phase.title}`);
      void celebrate();
    } else {
      toast(`Day ${day.day} complete`);
    }
  };

  return (
    <ol className="space-y-3">
      {days.map((day) => {
        const done = completed.includes(day.day);
        return (
          <li key={day.day} className={cn("rounded-[18px] border border-line bg-card p-5 transition-opacity", done && "opacity-70")}>
            <div className="flex items-start gap-4">
              <Checkbox.Root
                id={`day-${day.day}`}
                checked={done}
                onCheckedChange={() => onToggle(day)}
                aria-label={`Mark day ${day.day} complete`}
                className="mt-1 grid size-6 shrink-0 place-items-center rounded-full border border-fg-muted data-[state=checked]:border-primary data-[state=checked]:bg-primary"
              >
                <Checkbox.Indicator>
                  <Check size={14} className="text-white" />
                </Checkbox.Indicator>
              </Checkbox.Root>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <label htmlFor={`day-${day.day}`} className={cn("t-body-strong cursor-pointer", done && "line-through")}>
                    Day {day.day} · {day.title}
                  </label>
                  <span className="t-caption text-fg-muted">{day.hours}h</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {day.topics.map((t) => (
                    <span key={t} className="t-fine rounded-full border border-line px-2.5 py-1 text-fg-muted">{t}</span>
                  ))}
                </div>
                <p className="t-caption mt-3">
                  <span className="text-fg-muted">Practice: </span>
                  {day.task}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
