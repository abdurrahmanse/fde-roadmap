"use client";

import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { SpotlightCard } from "@/shared/ui/card";
import { ProgressBar } from "./progress-bar";
import { useProgress } from "../store";
import { allDays, phases, totalDays } from "@/modules/roadmap/data";

export function ProgressDashboard() {
  const completed = useProgress((s) => s.completed);
  const reset = useProgress((s) => s.reset);

  const percent = Math.round((completed.length / totalDays) * 100);
  const nextDay = allDays.find((d) => !completed.includes(d.day));
  const data = phases.map((p) => ({
    name: String(p.order).padStart(2, "0"),
    title: p.title,
    percent: Math.round(
      (p.days.filter((d) => completed.includes(d.day)).length / p.days.length) * 100,
    ),
  }));

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <SpotlightCard interactive>
          <p className="font-mono text-xs tracking-wider text-indigo-400 uppercase">Overall</p>
          <p className="t-hero text-metallic mt-2 tabular-nums">{percent}%</p>
          <ProgressBar value={percent} className="mt-5" label="Overall progress" />
        </SpotlightCard>
        <SpotlightCard interactive>
          <p className="font-mono text-xs tracking-wider text-indigo-400 uppercase">
            Days completed
          </p>
          <p className="t-hero text-metallic mt-2 tabular-nums">
            {completed.length}
            <span className="text-2xl font-normal text-subtle"> / {totalDays}</span>
          </p>
          <p className="mt-4 text-sm text-muted">
            {completed.length === 0
              ? "Check off Day 1 to light up your path."
              : `${totalDays - completed.length} days remaining.`}
          </p>
        </SpotlightCard>
      </div>

      <SpotlightCard strong className="p-6 md:p-8">
        <div className="flex items-baseline justify-between">
          <h2 className="text-base font-semibold tracking-tight text-ink">Progress by phase</h2>
          <span className="font-mono text-xs text-subtle">01 – 10</span>
        </div>
        <div className="mt-6 h-52 xs:h-56 sm:h-64 lg:h-72" role="img" aria-label="Bar chart of completion percentage for each phase">
          <ResponsiveContainer>
            <BarChart data={data}>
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
                    fill={d.percent === 100 ? "#818cf8" : "rgba(99, 102, 241, 0.45)"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </SpotlightCard>

      <SpotlightCard className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        {nextDay ? (
          <div>
            <p className="font-mono text-[11px] tracking-wider text-indigo-400 uppercase">
              Up next
            </p>
            <p className="mt-1 text-base font-medium text-ink">
              Day {nextDay.day} · {nextDay.title}
            </p>
          </div>
        ) : (
          <p className="text-base font-medium text-ink">All 60 days complete. Outstanding.</p>
        )}
        <div className="flex flex-wrap gap-3">
          {nextDay && (
            <Link href={`/phases/${nextDay.phaseSlug}`} className="btn-primary">
              Continue <ArrowRight size={15} />
            </Link>
          )}
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              if (window.confirm("Reset all progress?")) {
                reset();
                toast("Progress reset");
              }
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </SpotlightCard>
    </div>
  );
}
