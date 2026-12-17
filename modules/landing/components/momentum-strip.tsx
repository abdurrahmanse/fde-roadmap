"use client";

import Link from "next/link";
import NumberFlow from "@number-flow/react";
import { phases, totalDays, totalHours } from "@/modules/roadmap/data";
import { useNextStep } from "@/modules/progress/hooks";
import { Reveal } from "@/shared/ui/reveal";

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
        <div className="glass mx-auto grid max-w-5xl grid-cols-2 divide-y divide-line overflow-hidden rounded-2xl md:grid-cols-4 md:divide-x md:divide-y-0 2xl:max-w-6xl">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={
                i === 1
                  ? "border-l border-line px-5 py-4 text-center md:border-l-0 md:py-5"
                  : "px-5 py-4 text-center md:py-5"
              }
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-ink tabular-nums sm:text-3xl">
                {m.value}
                {m.suffix && <span className="text-lg font-normal text-subtle">{m.suffix}</span>}
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-wider text-muted uppercase">
                {m.label}
              </p>
            </div>
          ))}

          <Link
            href="/progress"
            className="group border-l border-line px-5 py-4 text-center transition-colors hover:bg-accent-soft md:border-l-0 md:py-5"
          >
            <p className="font-mono text-2xl font-semibold tracking-tight text-accent-text tabular-nums sm:text-3xl">
              <NumberFlow value={percent} suffix="%" />
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-wider text-muted uppercase transition-colors group-hover:text-ink">
              Your Progress →
            </p>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
