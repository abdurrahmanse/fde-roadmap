"use client";

import { Activity } from "lucide-react";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { SpotlightCard } from "@/shared/ui/card";
import { roleRadarData } from "../data/content";

export function FdeRoleRadar() {
  return (
    <SpotlightCard strong className="h-full min-w-0 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="inline-flex items-center gap-2 font-display text-base font-semibold tracking-tight text-ink">
          <Activity size={16} className="text-accent-text" aria-hidden />
          Capability Footprint
        </h3>
        <div className="flex items-center gap-3 font-mono text-[10px] text-muted">
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-sky-400" /> FDE
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-slate-400" /> SWE
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-emerald-400" /> SE
          </span>
        </div>
      </div>

      <div
        className="mt-4 h-64 xs:h-72 sm:h-80"
        role="img"
        aria-label="Radar chart comparing FDE, Software Engineer, and Solutions Engineer capabilities"
      >
        <ResponsiveContainer>
          <RadarChart data={roleRadarData}>
            <PolarGrid stroke="var(--line)" />
            <PolarAngleAxis
              dataKey="axis"
              tick={{ fontSize: 11, fill: "var(--muted)" }}
            />
            <Tooltip
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--line-strong)",
                borderRadius: 12,
                color: "var(--ink)",
                fontSize: 12,
              }}
            />
            <Radar
              name="Forward Deployed Engineer"
              dataKey="fde"
              stroke="#38bdf8"
              strokeWidth={2}
              fill="#38bdf8"
              fillOpacity={0.28}
            />
            <Radar
              name="Software Engineer"
              dataKey="swe"
              stroke="#64748b"
              strokeWidth={1.75}
              fill="#64748b"
              fillOpacity={0.12}
            />
            <Radar
              name="Solutions Engineer"
              dataKey="se"
              stroke="#10b981"
              strokeWidth={1.75}
              strokeDasharray="4 4"
              fill="transparent"
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </SpotlightCard>
  );
}
