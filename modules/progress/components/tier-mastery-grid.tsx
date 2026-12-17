"use client";

import Link from "next/link";
import { ArrowUpRight, Bot, Clock, Crown, Database, Terminal, TrendingUp } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { phases } from "@/modules/roadmap/data";
import { tierLadderSpecs, type TierLadderSpec } from "@/modules/roadmap/data/roadmap-page";
import { ProgressBar } from "./progress-bar";

function TierIcon({ icon }: { icon: TierLadderSpec["icon"] }) {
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

export function TierMasteryGrid({ completed }: { completed: number[] }) {
  return (
    <section className="container-page py-8 sm:py-10 lg:py-12">
      <SectionHeading
        eyebrow="Tier Mastery"
        icon={<TrendingUp size={12} aria-hidden />}
        title="Progression across all four FDE tiers."
        description="Jump straight into any career tier in the Blueprint Explorer."
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-3.5 xs:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {tierLadderSpecs.map((tier) => {
            const tierPhases = phases.filter((p) => p.level === tier.level);
            const tierDays = tierPhases.flatMap((p) => p.days);
            const done = tierDays.filter((d) => completed.includes(d.day)).length;
            const total = tierDays.length;
            const percent = total > 0 ? Math.round((done / total) * 100) : 0;
            const hoursLogged = tierDays
              .filter((d) => completed.includes(d.day))
              .reduce((sum, d) => sum + d.hours, 0);
            const hoursTotal = tierPhases.reduce((sum, p) => sum + p.totalHours, 0);

            return (
              <Link
                key={tier.id}
                href={`/roadmap?tier=${tier.id}`}
                className="group block h-full rounded-2xl focus-visible:outline-2"
              >
                <SpotlightCard
                  interactive
                  featured={percent === 100 || Boolean(tier.featured)}
                  className="flex h-full flex-col justify-between p-4 xs:p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="grid size-9 place-items-center rounded-xl border border-sky-400/35 bg-accent-soft text-accent-text">
                        <TierIcon icon={tier.icon} />
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Badge variant={percent === 100 ? "success" : "neutral"} size="sm">
                          {tier.years}
                        </Badge>
                        <ArrowUpRight
                          size={14}
                          className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
                          aria-hidden
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                        {tier.level}
                      </h3>
                      <span className="font-mono text-[11px] text-accent-text">{tier.motto}</span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-line pt-3.5">
                    <div className="flex items-center justify-between font-mono text-[11px] text-muted tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock size={11} aria-hidden />
                        {hoursLogged}/{hoursTotal}h
                      </span>
                      <span>
                        {done}/{total} · {percent}%
                      </span>
                    </div>
                    <ProgressBar value={percent} label={`${tier.level} mastery`} />
                  </div>
                </SpotlightCard>
              </Link>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
