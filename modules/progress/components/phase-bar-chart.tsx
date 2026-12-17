"use client";

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { SpotlightCard } from "@/shared/ui/card";
import type { PhaseChartDatum } from "../data/summary";

export function PhaseBarChart({ data }: { data: PhaseChartDatum[] }) {
  return (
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
  );
}
