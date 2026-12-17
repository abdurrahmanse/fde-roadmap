import { Check, Code2, GitCompareArrows, Minus, Presentation, Rocket } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { cn } from "@/shared/lib/cn";
import { fdeComparisons, fdePageCopy } from "../data/content";
import { FdeRoleRadar } from "./fde-role-radar";

function RoleIcon({ role }: { role: string }) {
  if (role.includes("Forward")) return <Rocket size={16} aria-hidden />;
  if (role.includes("Solutions")) return <Presentation size={16} aria-hidden />;
  return <Code2 size={16} aria-hidden />;
}

export function FdeComparisonGrid() {
  return (
    <section id="compare" className="container-page scroll-mt-24 py-10 sm:py-14 lg:py-16">
      <SectionHeading
        eyebrow={fdePageCopy.comparisonSection.eyebrow}
        icon={<GitCompareArrows size={12} aria-hidden />}
        title={fdePageCopy.comparisonSection.title}
        description={fdePageCopy.comparisonSection.description}
      />

      <Reveal>
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="min-w-0 lg:col-span-5">
            <FdeRoleRadar />
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-7">
            {fdeComparisons.map((c) => (
              <SpotlightCard
                key={c.role}
                interactive
                featured={c.featured}
                className="p-4 xs:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-xl border",
                        c.featured
                          ? "border-sky-400/45 bg-accent-soft text-accent-text"
                          : "border-line bg-pill-bg text-accent-text",
                      )}
                    >
                      <RoleIcon role={c.role} />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                        {c.role}
                      </h3>
                      <p className="text-xs text-muted">{c.context}</p>
                    </div>
                  </div>

                  <Badge variant={c.featured ? "accent" : "neutral"} size="sm">
                    {c.tag}
                  </Badge>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.focus}</p>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {c.traits.map((trait) => (
                    <span
                      key={trait.label}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px]",
                        trait.active
                          ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-500 dark:text-emerald-300"
                          : "border-line bg-pill-bg text-subtle",
                      )}
                    >
                      {trait.active ? (
                        <Check size={10} aria-hidden />
                      ) : (
                        <Minus size={10} aria-hidden />
                      )}
                      <span>{trait.label}</span>
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
