"use client";

import Link from "next/link";
import NumberFlow from "@number-flow/react";
import { CalendarDays, Clock, Layers, Trophy } from "lucide-react";
import { phases, totalDays, totalHours } from "@/modules/roadmap/data";
import { useNextStep } from "@/modules/progress/hooks";
import { Reveal } from "@/shared/ui/reveal";
import { MetricTile } from "./metric-tile";

export function MomentumStrip() {
  const { percent } = useNextStep();

  const metrics = [
    {
      label: "Phases",
      value: String(phases.length).padStart(2, "0"),
      suffix: "",
      icon: <Layers size={15} aria-hidden />,
    },
    {
      label: "Focused Days",
      value: String(totalDays),
      suffix: "",
      icon: <CalendarDays size={15} aria-hidden />,
    },
    {
      label: "Practice Hours",
      value: String(totalHours),
      suffix: "h",
      icon: <Clock size={15} aria-hidden />,
    },
  ];

  return (
    <section aria-label="Roadmap metrics" className="container-page pb-6 sm:pb-8">
      <Reveal>
        <div className="glass grid grid-cols-2 divide-y divide-line overflow-hidden rounded-2xl md:grid-cols-4 md:divide-x md:divide-y-0">
          {metrics.map((m, i) => (
            <MetricTile
              key={m.label}
              icon={m.icon}
              label={m.label}
              value={m.value}
              suffix={m.suffix}
              className={i === 1 ? "border-l border-line md:border-l-0" : undefined}
            />
          ))}

          <Link
            href="/progress"
            className="group border-l border-line transition-colors hover:bg-accent-soft md:border-l-0"
          >
            <MetricTile
              accent
              icon={<Trophy size={15} aria-hidden />}
              label="Your Progress →"
              value={<NumberFlow value={percent} suffix="%" />}
            />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
