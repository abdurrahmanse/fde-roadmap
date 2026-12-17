"use client";

import Link from "next/link";
import NumberFlow from "@number-flow/react";
import { AlertDialog } from "radix-ui";
import { ArrowRight, Copy, RotateCcw } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { SpotlightCard } from "@/shared/ui/card";
import { ProgressBar } from "./progress-bar";
import { SkillRadar } from "./skill-radar";
import { useNextStep } from "../hooks";
import { useProgress } from "../store";
import { phases, totalDays, totalHours } from "@/modules/roadmap/data";

export function ProgressDashboard() {
  const completed = useProgress((s) => s.completed);
  const reset = useProgress((s) => s.reset);
  const { percent, completedCount, hoursDone, nextDay } = useNextStep();

  const data = phases.map((p) => ({
    name: String(p.order).padStart(2, "0"),
    title: p.title,
    percent: Math.round(
      (p.days.filter((d) => completed.includes(d.day)).length / p.days.length) * 100,
    ),
  }));

  const copySummary = async () => {
    const completedPhases = phases.filter((p) =>
      p.days.every((d) => completed.includes(d.day)),
    ).length;
    const summary = `FDE Roadmap Progress: ${percent}% (${completedCount}/${totalDays} days · ${hoursDone}/${totalHours}h · ${completedPhases}/${phases.length} phases complete)`;
    try {
      await navigator.clipboard.writeText(summary);
      toast.success("Progress summary copied");
    } catch {
      toast.error("Unable to copy to clipboard");
    }
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 xs:grid-cols-2 md:grid-cols-3">
        <SpotlightCard interactive featured={percent === 100}>
          <p className="font-mono text-xs tracking-wider text-accent-text uppercase">Overall</p>
          <p className="t-hero text-metallic mt-2 tabular-nums">
            <NumberFlow value={percent} suffix="%" />
          </p>
          <ProgressBar value={percent} className="mt-5" label="Overall progress" />
        </SpotlightCard>

        <SpotlightCard interactive>
          <p className="font-mono text-xs tracking-wider text-accent-text uppercase">
            Days completed
          </p>
          <p className="t-hero text-metallic mt-2 tabular-nums">
            <NumberFlow value={completedCount} />
            <span className="text-2xl font-normal text-subtle"> / {totalDays}</span>
          </p>
          <p className="mt-4 text-sm text-muted">
            {completedCount === 0
              ? "Check off Day 1 to light up your path."
              : `${totalDays - completedCount} days remaining.`}
          </p>
        </SpotlightCard>

        <SpotlightCard interactive className="xs:col-span-2 md:col-span-1">
          <p className="font-mono text-xs tracking-wider text-accent-text uppercase">
            Hours practiced
          </p>
          <p className="t-hero text-metallic mt-2 tabular-nums">
            <NumberFlow value={hoursDone} suffix="h" />
            <span className="text-2xl font-normal text-subtle"> / {totalHours}h</span>
          </p>
          <p className="mt-4 text-sm text-muted">
            {hoursDone === 0
              ? "Each day takes 2–4 focused hours."
              : `${totalHours - hoursDone}h remaining across the path.`}
          </p>
        </SpotlightCard>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <SpotlightCard strong className="p-4 xs:p-5 md:p-7 2xl:p-8">
          <div className="flex items-baseline justify-between">
            <h2 className="text-base font-semibold tracking-tight text-ink">Progress by phase</h2>
            <span className="font-mono text-xs text-subtle">01 – 10</span>
          </div>
          <div
            className="mt-6 h-52 xs:h-60 sm:h-64 lg:h-72 2xl:h-80"
            role="img"
            aria-label="Bar chart of completion percentage for each phase"
          >
            <ResponsiveContainer>
              <BarChart data={data}>
                <defs>
                  <linearGradient id="phaseBarComplete" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity={1} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0.9} />
                  </linearGradient>
                  <linearGradient id="phaseBarPartial" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0.3} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--line)" />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "var(--muted)" }}
                />
                <YAxis
                  domain={[0, 100]}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "var(--muted)" }}
                  unit="%"
                  width={44}
                />
                <Tooltip
                  cursor={{ fill: "rgba(99, 102, 241, 0.1)" }}
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--line-strong)",
                    borderRadius: 12,
                    color: "var(--ink)",
                    fontSize: 13,
                  }}
                  formatter={(v) => [`${v}%`, "Complete"]}
                  labelFormatter={(_, p) => p?.[0]?.payload?.title}
                />
                <Bar dataKey="percent" radius={[6, 6, 0, 0]}>
                  {data.map((d) => (
                    <Cell
                      key={d.name}
                      fill={d.percent === 100 ? "url(#phaseBarComplete)" : "url(#phaseBarPartial)"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SpotlightCard>

        <SpotlightCard strong className="p-4 xs:p-5 md:p-7 2xl:p-8">
          <div className="flex items-baseline justify-between">
            <h2 className="text-base font-semibold tracking-tight text-ink">FDE skill radar</h2>
            <span className="font-mono text-xs text-subtle">Target vs You</span>
          </div>
          <div className="mt-6">
            <SkillRadar />
          </div>
        </SpotlightCard>
      </div>

      <SpotlightCard className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        {nextDay ? (
          <div>
            <p className="font-mono text-[11px] tracking-wider text-accent-text uppercase">
              Up next
            </p>
            <p className="mt-1 text-base font-medium text-ink">
              Day {nextDay.day} · {nextDay.title}
            </p>
          </div>
        ) : (
          <p className="text-base font-medium text-ink">All {totalDays} days complete. Outstanding.</p>
        )}

        <div className="flex w-full flex-col gap-2.5 xs:w-auto xs:flex-row xs:flex-wrap xs:gap-3">
          {nextDay && (
            <Link
              href={`/phases/${nextDay.phaseSlug}#day-${nextDay.day}`}
              className="btn-primary w-full xs:w-auto"
            >
              Continue <ArrowRight size={15} />
            </Link>
          )}
          <button
            type="button"
            className="btn-secondary w-full xs:w-auto"
            onClick={copySummary}
          >
            <Copy size={14} aria-hidden /> Copy summary
          </button>

          <AlertDialog.Root>
            <AlertDialog.Trigger asChild>
              <button
                type="button"
                className="btn-secondary w-full xs:w-auto"
                disabled={completedCount === 0}
              >
                <RotateCcw size={14} aria-hidden /> Reset
              </button>
            </AlertDialog.Trigger>
            <AlertDialog.Portal>
              <AlertDialog.Overlay className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md animate-in fade-in-0" />
              <AlertDialog.Content className="glass-strong fixed top-1/2 left-1/2 z-[61] w-[min(420px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-2xl p-6 animate-in fade-in-0 zoom-in-95">
                <AlertDialog.Title className="text-lg font-semibold tracking-tight text-ink">
                  Reset all progress?
                </AlertDialog.Title>
                <AlertDialog.Description className="mt-2 text-sm leading-relaxed text-muted">
                  This clears all {completedCount} completed days stored in your browser. This action
                  cannot be undone.
                </AlertDialog.Description>
                <div className="mt-6 flex justify-end gap-3">
                  <AlertDialog.Cancel asChild>
                    <button type="button" className="btn-secondary !px-4 !py-2 !text-sm">
                      Cancel
                    </button>
                  </AlertDialog.Cancel>
                  <AlertDialog.Action asChild>
                    <button
                      type="button"
                      className="btn-primary !px-4 !py-2 !text-sm"
                      onClick={() => {
                        reset();
                        toast("Progress reset");
                      }}
                    >
                      Reset progress
                    </button>
                  </AlertDialog.Action>
                </div>
              </AlertDialog.Content>
            </AlertDialog.Portal>
          </AlertDialog.Root>
        </div>
      </SpotlightCard>
    </div>
  );
}
