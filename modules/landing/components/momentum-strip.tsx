"use client";

import Link from "next/link";
import NumberFlow from "@number-flow/react";
import { phases, totalDays, totalHours } from "@/modules/roadmap/data";
import { useNextStep } from "@/modules/progress/hooks";
import { Reveal } from "@/shared/ui/reveal";
import { MetricTile } from "./metric-tile";

export function MomentumStrip() {
  const { percent } = useNextStep();

  const metrics = [
    { label: "Phases", value: String(phases.length).padStart(2, "0"), suffix: "" },
    { label: "Focused Days", value: String(totalDays), suffix: "" },
    { label: "Practice Hours", value: String(totalHours), suffix: "h" },
  ];

  return (
    <section aria-label="Roadmap metrics" className="container-page pb-8 sm:pb-12">
      <Reveal>
        <div className="glass grid grid-cols-2 divide-y divide-line overflow-hidden rounded-2xl md:grid-cols-4 md:divide-x md:divide-y-0">
          {metrics.map((m, i) => (
            <MetricTile
              key={m.label}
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
              label="Your Progress →"
              value={<NumberFlow value={percent} suffix="%" />}
            />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
