"use client";

import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { Card } from "@/shared/ui/card";
import { ProgressBar } from "./progress-bar";
import { useProgress } from "../store";
import { allDays, phases, totalDays, totalHours } from "@/modules/roadmap/data";

export function ProgressDashboard() {
  const completed = useProgress((s) => s.completed);
  const reset = useProgress((s) => s.reset);

  const percent = Math.round((completed.length / totalDays) * 100);
  const hoursDone = allDays.filter((d) => completed.includes(d.day)).reduce((s, d) => s + d.hours, 0);
  const nextDay = allDays.find((d) => !completed.includes(d.day));
  const data = phases.map((p) => ({
    name: String(p.order).padStart(2, "0"),
    title: p.title,
    percent: Math.round((p.days.filter((d) => completed.includes(d.day)).length / p.days.length) * 100),
  }));

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-3">
        <Card>
          <p className="t-caption text-fg-muted">Overall</p>
          <p className="t-hero mt-1">{percent}%</p>
          <ProgressBar value={percent} className="mt-4" label="Overall progress" />
        </Card>
        <Card>
          <p className="t-caption text-fg-muted">Days completed</p>
          <p className="t-hero mt-1">{completed.length}<span className="t-lead text-fg-muted"> / {totalDays}</span></p>
        </Card>
        <Card>
          <p className="t-caption text-fg-muted">Hours practiced</p>
          <p className="t-hero mt-1">{hoursDone}<span className="t-lead text-fg-muted"> / {totalHours}</span></p>
        </Card>
      </div>

      <Card>
        <h2 className="t-tagline">Progress by phase</h2>
        <div className="mt-4 h-64" role="img" aria-label="Bar chart of completion percentage for each phase">
          <ResponsiveContainer>
            <BarChart data={data}>
              <CartesianGrid vertical={false} stroke="#e0e0e0" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} unit="%" width={44} />
              <Tooltip cursor={{ fill: "rgba(0,0,0,0.04)" }} formatter={(v) => [`${v}%`, "Complete"]} labelFormatter={(_, p) => p?.[0]?.payload?.title} />
              <Bar dataKey="percent" radius={[6, 6, 0, 0]}>
                {data.map((d) => <Cell key={d.name} fill={d.percent === 100 ? "#0066cc" : "#7ab4ec"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="flex flex-col items-center justify-between gap-4 rounded-[18px] border border-line bg-card p-6 sm:flex-row">
        {nextDay ? (
          <p className="t-body-strong">Up next: Day {nextDay.day} · {nextDay.title}</p>
        ) : (
          <p className="t-body-strong">All days complete. Congratulations!</p>
        )}
        <div className="flex gap-3">
          {nextDay && <Link href={`/phases/${nextDay.phaseSlug}#days`} className="btn-primary">Continue</Link>}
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
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
