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
    <ol className="glass divide-y divide-white/[0.07] overflow-hidden rounded-2xl">
      {days.map((day) => {
        const done = completed.includes(day.day);
        return (
          <li
            key={day.day}
            className={cn(
              "flex items-start gap-4 p-5 transition-colors hover:bg-white/[0.025]",
              done && "bg-indigo-500/[0.05]",
            )}
          >
            <Checkbox.Root
              id={`day-${day.day}`}
              checked={done}
              onCheckedChange={() => onToggle(day)}
              aria-label={`Mark day ${day.day} complete`}
              className="mt-0.5 grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/[0.03] transition-all data-[state=checked]:border-indigo-400 data-[state=checked]:bg-indigo-500 data-[state=checked]:shadow-[0_0_14px_rgba(99,102,241,0.6)]"
            >
              <Checkbox.Indicator>
                <Check size={14} className="text-white" />
              </Checkbox.Indicator>
            </Checkbox.Root>
            <label htmlFor={`day-${day.day}`} className="min-w-0 flex-1 cursor-pointer">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span
                  className={cn(
                    "text-[15px] font-medium text-white transition-colors",
                    done && "text-subtle line-through",
                  )}
                >
                  <span className="mr-2 font-mono text-xs text-indigo-400">
                    DAY {String(day.day).padStart(2, "0")}
                  </span>
                  {day.title}
                </span>
                <span className="font-mono text-xs text-subtle">{day.hours}h</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{day.task}</p>
            </label>
          </li>
        );
      })}
    </ol>
  );
}
