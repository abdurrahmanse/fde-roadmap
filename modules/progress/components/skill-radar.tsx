"use client";

import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
} from "recharts";
import { ChartFrame } from "@/shared/ui/chart-frame";
import { useMounted } from "@/shared/lib/use-mounted";
import { phases } from "@/modules/roadmap/data";
import { skillAreas } from "@/modules/roadmap/selectors";
import { useProgress } from "../store";

export function SkillRadar() {
  const completed = useProgress((s) => s.completed);
  const mounted = useMounted();
  const activeCompleted = mounted ? completed : [];

  const data = skillAreas.map((s) => {
    const phase = phases.find((p) => p.slug === s.key)!;
    const done = phase.days.filter((d) => activeCompleted.includes(d.day)).length;
    return {
      area: s.area,
      target: s.target,
      you: Math.round((done / phase.days.length) * s.target),
    };
  });

  return (
    <ChartFrame
      className="h-52 xs:h-60 sm:h-64 lg:h-72 2xl:h-80"
      label="Radar chart comparing target FDE skill profile with your current progress"
    >
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="var(--line-strong)" />
        <PolarAngleAxis dataKey="area" tick={{ fill: "var(--muted)", fontSize: 11 }} />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Radar
          name="Target FDE"
          dataKey="target"
          stroke="var(--subtle)"
          strokeDasharray="4 4"
          fill="var(--subtle)"
          fillOpacity={0.08}
        />
        <Radar
          name="You today"
          dataKey="you"
          stroke="#38bdf8"
          fill="#0284c7"
          fillOpacity={0.38}
        />
        <Legend wrapperStyle={{ fontSize: 12, color: "var(--muted)" }} />
      </RadarChart>
    </ChartFrame>
  );
}
