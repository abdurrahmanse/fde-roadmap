"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Layers,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import {
  breakdownSectionCopy,
  cadenceRules,
  getTierEffortData,
  type CadenceRule,
} from "../data/roadmap-page";

function CadenceIcon({ icon }: { icon: CadenceRule["icon"] }) {
  switch (icon) {
    case "zap":
      return <Zap size={15} className="text-accent-text" aria-hidden />;
    case "target":
      return <Target size={15} className="text-accent-text" aria-hidden />;
    case "layers":
      return <Layers size={15} className="text-accent-text" aria-hidden />;
    case "trending-up":
      return <TrendingUp size={15} className="text-accent-text" aria-hidden />;
  }
}

const effortData = getTierEffortData();

/** Curriculum Telemetry: 4-tier effort distribution bar chart + FDE execution cadence card. */
export function RoadmapBreakdownSection() {
  return (
    <section className="container-page pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      <SectionHeading
        eyebrow={breakdownSectionCopy.eyebrow}
        icon={<SlidersHorizontal size={12} aria-hidden />}
        title={breakdownSectionCopy.title}
        description={breakdownSectionCopy.description}
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
          <SpotlightCard strong className="min-w-0 p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="inline-flex items-center gap-2 font-display text-base font-semibold tracking-tight text-ink">
                <BarChart3 size={16} className="text-accent-text" aria-hidden />
                Hours & Milestones by Career Tier
              </h3>
              <div className="flex items-center gap-3 font-mono text-[11px] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-blue-500" /> Hours
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-cyan-400" /> Milestones
                </span>
              </div>
            </div>

            <div
              className="mt-6 h-56 xs:h-64 sm:h-72"
              role="img"
              aria-label="Bar chart comparing hours and milestones across Entry, Mid, Senior, and Pro Max tiers"
            >
              <ResponsiveContainer>
                <BarChart data={effortData} barGap={6}>
                  <CartesianGrid vertical={false} stroke="var(--line)" />
                  <XAxis
                    dataKey="tier"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "var(--muted)" }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "var(--muted)" }}
                    width={36}
                  />
                  <Tooltip
                    cursor={{ fill: "var(--pill-bg)" }}
                    contentStyle={{
                      background: "var(--surface)",
                      border: "1px solid var(--line-strong)",
                      borderRadius: 12,
                      color: "var(--ink)",
                      fontSize: 13,
                    }}
                  />
                  <Bar
                    dataKey="hours"
                    name="Build Hours"
                    fill="#3b82f6"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={36}
                  />
                  <Bar
                    dataKey="milestones"
                    name="Milestones"
                    fill="#22d3ee"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={36}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SpotlightCard>

          <SpotlightCard
            featured
            className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2 font-display text-base font-semibold tracking-tight text-ink">
                  <Zap size={16} className="text-accent-text" aria-hidden />
                  FDE Field Cadence
                </h3>
                <span className="font-mono text-[10px] tracking-wider text-accent-text uppercase">
                  Execution Spec
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {cadenceRules.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded-xl border border-line bg-pill-bg p-3.5 transition-colors hover:border-line-strong"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <CadenceIcon icon={rule.icon} />
                      <span className="font-display text-lg font-bold tracking-tight text-ink tabular-nums">
                        {rule.metric}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-ink">{rule.label}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{rule.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line pt-4">
              <Link href="/progress" className="btn-primary flex-1 justify-center">
                <span>Progress Telemetry</span>
                <ArrowRight size={14} aria-hidden />
              </Link>
              <Link href="/fde" className="btn-secondary justify-center">
                <BookOpen size={14} className="text-accent-text" aria-hidden />
                <span>FDE Formula</span>
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </Reveal>
    </section>
  );
}
