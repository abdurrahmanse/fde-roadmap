"use client";

import Link from "next/link";
import { ArrowUpRight, Bot, Crown, Database, Terminal, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SpotlightCard } from "@/shared/ui/card";
import { SectionHeading } from "@/shared/ui/section-heading";
import { Reveal } from "@/shared/ui/reveal";
import {
  careerCurveData,
  careerTiers,
  formulaSectionCopy,
  type CareerTier,
} from "../data/career-formula";

function TierIcon({ icon }: { icon: CareerTier["icon"] }) {
  switch (icon) {
    case "terminal":
      return <Terminal size={16} aria-hidden />;
    case "database":
      return <Database size={16} aria-hidden />;
    case "bot":
      return <Bot size={16} aria-hidden />;
    case "crown":
      return <Crown size={16} aria-hidden />;
  }
}

export function CareerFormulaChart() {
  return (
    <section id="formula" className="container-page scroll-mt-20 py-12 sm:py-16 lg:py-20">
      <SectionHeading
        eyebrow={formulaSectionCopy.eyebrow}
        icon={<TrendingUp size={12} aria-hidden />}
        title={formulaSectionCopy.title}
        description={formulaSectionCopy.description}
      />

      <Reveal>
        <SpotlightCard strong className="p-4 xs:p-5 md:p-7 2xl:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-ink">
              <TrendingUp size={16} className="text-accent-text" aria-hidden />
              FDE Capability Compounding Curve (Yr 0 → Yr 7+)
            </h3>
            <span className="font-mono text-xs text-subtle">Systems · Customer · Leverage</span>
          </div>

          <div
            className="mt-6 h-56 xs:h-64 sm:h-72 lg:h-80"
            role="img"
            aria-label="Area chart showing Forward Deployed Engineer growth from Year 0 to Year 7+"
          >
            <ResponsiveContainer>
              <AreaChart data={careerCurveData}>
                <defs>
                  <linearGradient id="fdeSysGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fdeCustGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fdeLevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--line)" />
                <XAxis
                  dataKey="year"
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
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--line-strong)",
                    borderRadius: 12,
                    color: "var(--ink)",
                    fontSize: 13,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12, color: "var(--muted)" }} />
                <Area
                  type="monotone"
                  dataKey="systems"
                  name="Systems & AI"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#fdeSysGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="customer"
                  name="Customer Ownership"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  fill="url(#fdeCustGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="leverage"
                  name="Org Leverage"
                  stroke="#10b981"
                  strokeWidth={2.2}
                  fill="url(#fdeLevGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SpotlightCard>
      </Reveal>

      <div className="mt-5 grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4">
        {careerTiers.map((t, i) => (
          <Reveal key={t.level} delay={i * 0.06}>
            <Link href={t.href} className="group block h-full rounded-2xl">
              <SpotlightCard interactive featured={t.featured} className="h-full p-5">
                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-xl border border-sky-400/35 bg-accent-soft text-accent-text">
                    <TierIcon icon={t.icon} />
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
                    aria-hidden
                  />
                </div>
                <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase">
                  <span className="text-accent-text">{t.level}</span>
                  <span className="text-muted">{t.years}</span>
                </div>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink">{t.formula}</h3>
                <p className="mt-1.5 text-xs text-muted">{t.focus}</p>
                <p className="mt-3 font-mono text-[11px] text-subtle">{t.stages}</p>
              </SpotlightCard>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
