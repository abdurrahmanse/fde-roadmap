"use client";

import { Checkbox } from "radix-ui";
import { Check, Clock, Tag, Terminal } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import type { Day } from "@/modules/roadmap/types";

interface DayChecklistItemProps {
  day: Day;
  done: boolean;
  onToggle: (day: Day) => void;
}

export function DayChecklistItem({ day, done, onToggle }: DayChecklistItemProps) {
  return (
    <li
      id={`day-${day.day}`}
      className={cn(
        "flex scroll-mt-24 items-start gap-3 p-3.5 transition-colors hover:bg-pill-bg xs:gap-4 xs:p-4 sm:p-5",
        done && "bg-emerald-500/[0.06]",
      )}
    >
      <Checkbox.Root
        id={`day-${day.day}-check`}
        checked={done}
        onCheckedChange={() => onToggle(day)}
        aria-label={`Mark day ${day.day} complete`}
        className="mt-0.5 grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border border-line-strong bg-pill-bg transition-all data-[state=checked]:border-emerald-400 data-[state=checked]:bg-emerald-500 data-[state=checked]:shadow-[0_0_14px_rgba(16,185,129,0.5)]"
      >
        <Checkbox.Indicator>
          <Check size={14} className="text-white" />
        </Checkbox.Indicator>
      </Checkbox.Root>
      <label htmlFor={`day-${day.day}-check`} className="min-w-0 flex-1 cursor-pointer">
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
          <span className="inline-flex items-center gap-1 font-mono text-xs text-subtle">
            <Clock size={12} aria-hidden />
            {day.hours}h
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {day.topics.map((topic) => (
            <span
              key={topic}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-pill-bg px-2 py-0.5 text-[11px] text-subtle"
            >
              <Tag size={10} className="text-accent-text" aria-hidden />
              {topic}
            </span>
          ))}
        </div>
        <p className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-muted">
          <Terminal size={14} className="mt-1 shrink-0 text-accent-text" aria-hidden />
          <span>{day.task}</span>
        </p>
      </label>
    </li>
  );
}
