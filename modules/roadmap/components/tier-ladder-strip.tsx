"use client";

import { ArrowDownRight, Bot, Clock, Crown, Database, Terminal, TrendingUp } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { useMounted } from "@/shared/lib/use-mounted";
import { cn } from "@/shared/lib/cn";
import { ProgressBar } from "@/modules/progress/components/progress-bar";
import { useProgress } from "@/modules/progress/store";
import { phases } from "../data";
import type { TrackFilter } from "../data/tracks";
import { tierLadderSpecs, type TierLadderSpec } from "../data/roadmap-page";

interface TierLadderStripProps {
  activeTier: TrackFilter;
  onSelectTier: (tier: TrackFilter) => void;
}

function TierGlyph({ icon }: { icon: TierLadderSpec["icon"] }) {
  switch (icon) {
    case "terminal":
      return <Terminal size={17} aria-hidden />;
    case "database":
      return <Database size={17} aria-hidden />;
    case "bot":
      return <Bot size={17} aria-hidden />;
    case "crown":
      return <Crown size={17} aria-hidden />;
  }
}

/** Interactive 4-tier FDE career ladder strip synchronized with explorer filtering. */
export function TierLadderStrip({ activeTier, onSelectTier }: TierLadderStripProps) {
  const completed = useProgress((s) => s.completed);
  const mounted = useMounted();
  const activeCompleted = mounted ? completed : [];

  return (
    <section className="container-page py-10 sm:py-14 lg:py-16">
      <SectionHeading
        eyebrow="Career Ladder"
        icon={<TrendingUp size={12} aria-hidden />}
        title="Four tiers. Ten compounding stages."
        description="Click any tier to filter the Blueprint Explorer below."
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-3.5 xs:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {tierLadderSpecs.map((tier) => {
            const tierPhases = phases.filter((p) => p.level === tier.level);
            const tierDays = tierPhases.flatMap((p) => p.days);
            const done = tierDays.filter((d) => activeCompleted.includes(d.day)).length;
            const total = tierDays.length;
            const percent = total > 0 ? Math.round((done / total) * 100) : 0;
            const hours = tierPhases.reduce((sum, p) => sum + p.totalHours, 0);
            const selected = activeTier === tier.id;

            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectTier(selected ? "all" : tier.id)}
                aria-pressed={selected}
                className="group block h-full w-full rounded-2xl text-left focus-visible:outline-2"
              >
                <SpotlightCard
                  interactive
                  featured={selected || Boolean(tier.featured && activeTier === "all")}
                  className={cn(
                    "flex h-full flex-col justify-between p-4 xs:p-5 transition-colors",
                    selected && "border-sky-400/60",
                    percent === 100 && "border-emerald-400/50",
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex size-10 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105",
                          selected || tier.featured
                            ? "border-sky-400/45 bg-gradient-to-br from-blue-500/20 to-cyan-500/15 text-accent-text"
                            : "border-line bg-pill-bg text-accent-text",
                        )}
                      >
                        <TierGlyph icon={tier.icon} />
                      </span>

                      <div className="flex items-center gap-1.5">
                        <Badge variant={selected ? "accent" : "neutral"} size="sm">
                          {tier.years}
                        </Badge>
                        <span
                          className={cn(
                            "grid size-7 place-items-center rounded-full border transition-colors",
                            selected
                              ? "border-sky-400/50 bg-accent-soft text-accent-text"
                              : "border-line bg-pill-bg text-muted group-hover:text-ink",
                          )}
                        >
                          <ArrowDownRight size={13} aria-hidden />
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                        {tier.level}
                      </h3>
                      <span className="font-mono text-[11px] text-accent-text">{tier.motto}</span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {tierPhases.map((p) => (
                        <span
                          key={p.slug}
                          className="rounded-md border border-line bg-pill-bg px-2 py-0.5 font-mono text-[10px] text-ink-soft"
                        >
                          {String(p.order).padStart(2, "0")} {p.shortTitle}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-line pt-3.5">
                    <div className="flex items-center justify-between font-mono text-[11px] text-subtle">
                      <span className="inline-flex items-center gap-1">
                        <Clock size={11} aria-hidden /> {hours}h
                      </span>
                      <span className="tabular-nums">
                        {done}/{total} · {percent}%
                      </span>
                    </div>
                    <ProgressBar value={percent} label={`${tier.level} tier progress`} />
                  </div>
                </SpotlightCard>
              </button>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
