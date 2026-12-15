"use client";

import { Legend, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from "recharts";
import { useProgress } from "@/modules/progress/store";
import { phases } from "@/modules/roadmap/data";
import { skillAreas } from "@/modules/roadmap/selectors";

export function SkillRadar() {
  const completed = useProgress((s) => s.completed);
  const data = skillAreas.map((s) => {
    const phase = phases.find((p) => p.slug === s.key)!;
    const done = phase.days.filter((d) => completed.includes(d.day)).length;
    return { area: s.area, target: s.target, you: Math.round((done / phase.days.length) * s.target) };
  });

  return (
    <div className="h-[420px] w-full" role="img" aria-label="Radar chart comparing target skill level with your current progress">
      <ResponsiveContainer>
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="#d2d2d7" />
          <PolarAngleAxis dataKey="area" tick={{ fill: "#1d1d1f", fontSize: 13 }} />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
          <Radar name="Target after roadmap" dataKey="target" stroke="#7a7a7a" strokeDasharray="4 4" fill="#7a7a7a" fillOpacity={0.08} />
          <Radar name="You today" dataKey="you" stroke="#0066cc" fill="#0066cc" fillOpacity={0.35} />
          <Legend wrapperStyle={{ fontSize: 13 }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
