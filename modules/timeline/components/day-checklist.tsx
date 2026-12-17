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
  confetti({
    particleCount: 90,
    spread: 70,
    origin: { y: 0.7 },
    colors: ["#6366f1", "#818cf8", "#a78bfa", "#ffffff"],
  });
}

export function DayChecklist({ days }: { days: Day[] }) {
  const completed = useProgress((s) => s.completed);
  const toggleDay = useProgress((s) => s.toggleDay);

  const onToggle = (day: Day) => {
    const wasDone = completed.includes(day.day);
    toggleDay(day.day);
    if (wasDone) return;
    const phase = phases.find((p) => p.slug === day.phaseSlug)!;
    if (phase.days.every((d) => d.day === day.day || completed.includes(d.day))) {
      toast.success(`Phase complete: ${phase.title}`);
      void celebrate();
    } else {
      toast(`Day ${day.day} complete`);
    }
  };

  return (
    <ol className="glass divide-y divide-line overflow-hidden rounded-2xl">
      {days.map((day) => {
        const done = completed.includes(day.day);
        return (
          <li
            key={day.day}
            id={`day-${day.day}`}
            className={cn(
              "flex scroll-mt-24 items-start gap-3 p-3.5 transition-colors hover:bg-pill-bg xs:gap-4 xs:p-4 sm:p-5",
              done && "bg-accent-soft",
            )}
          >
            <Checkbox.Root
              id={`day-${day.day}`}
              checked={done}
              onCheckedChange={() => onToggle(day)}
              aria-label={`Mark day ${day.day} complete`}
              className="mt-0.5 grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border border-line-strong bg-pill-bg transition-all data-[state=checked]:border-indigo-400 data-[state=checked]:bg-indigo-500 data-[state=checked]:shadow-[0_0_14px_rgba(99,102,241,0.5)]"
            >
              <Checkbox.Indicator>
                <Check size={14} className="text-white" />
              </Checkbox.Indicator>
            </Checkbox.Root>
            <label htmlFor={`day-${day.day}`} className="min-w-0 flex-1 cursor-pointer">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span
                  className={cn(
                    "text-[15px] font-medium text-ink transition-colors",
                    done && "text-subtle line-through",
                  )}
                >
                  <span className="mr-2 font-mono text-xs text-accent-text">
                    DAY {String(day.day).padStart(2, "0")}
                  </span>
                  {day.title}
                </span>
                <span className="font-mono text-xs text-subtle">{day.hours}h</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {day.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-line bg-pill-bg px-2 py-0.5 text-[11px] text-subtle"
                  >
                    {topic}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{day.task}</p>
            </label>
          </li>
        );
      })}
    </ol>
  );
}
