"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Blocks, Compass, Cpu, Crown, Equal, Plus, Sparkles } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { cn } from "@/shared/lib/cn";
import { fdeFormulaTerms, type FdeFormulaTerm, type FormulaTermId } from "../data/content";

function TermIcon({ icon }: { icon: FdeFormulaTerm["icon"] }) {
  switch (icon) {
    case "cpu":
      return <Cpu size={15} aria-hidden />;
    case "compass":
      return <Compass size={15} aria-hidden />;
    case "blocks":
      return <Blocks size={15} aria-hidden />;
    case "crown":
      return <Crown size={15} aria-hidden />;
  }
}

export function FdeFormulaStrip() {
  const [selectedId, setSelectedId] = useState<FormulaTermId>("pro-max");
  const active = fdeFormulaTerms.find((t) => t.id === selectedId) ?? fdeFormulaTerms[3];
  const inputs = fdeFormulaTerms.slice(0, 3);
  const result = fdeFormulaTerms[3];

  return (
    <section className="container-page py-10 sm:py-14 lg:py-16">
      <SectionHeading
        eyebrow="The Career Formula"
        icon={<Sparkles size={12} aria-hidden />}
        title="Three forces. One compounding role."
        description="Inspect any variable in the Pro Max FDE equation to view its stack and target stages."
      />

      <Reveal>
        <SpotlightCard strong className="p-4 xs:p-5 sm:p-6 lg:p-7">
          <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.15fr]">
            {inputs.map((item, idx) => {
              const isSelected = selectedId === item.id;
              return (
                <div key={item.id} className="contents">
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "cursor-pointer rounded-xl border px-4 py-3 text-left transition-all md:text-center",
                      isSelected
                        ? "border-sky-400/55 bg-accent-soft shadow-[0_0_24px_rgba(56,189,248,0.18)]"
                        : "border-line bg-pill-bg hover:border-line-strong",
                    )}
                  >
                    <p className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-ink">
                      <span className="text-accent-text">
                        <TermIcon icon={item.icon} />
                      </span>
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{item.sub}</p>
                  </button>
                  <span className="hidden justify-center text-subtle md:flex" aria-hidden>
                    {idx < inputs.length - 1 ? <Plus size={16} /> : <Equal size={16} />}
                  </span>
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => setSelectedId(result.id)}
              aria-pressed={selectedId === result.id}
              className={cn(
                "flex cursor-pointer flex-col items-start rounded-xl border px-4 py-3 text-left transition-all md:items-center md:text-center",
                selectedId === result.id
                  ? "border-sky-400/65 bg-accent-soft shadow-[0_0_28px_rgba(56,189,248,0.28)]"
                  : "border-sky-400/35 bg-accent-soft/60 hover:border-sky-400/60",
              )}
            >
              <p className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-accent-text">
                <Crown size={14} aria-hidden />
                {result.label}
              </p>
              <p className="mt-0.5 text-xs text-ink-soft">{result.sub}</p>
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 items-center gap-4 rounded-2xl border border-line bg-pill-bg p-4 sm:p-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2">
                <Badge variant="accent" size="sm" icon={<TermIcon icon={active.icon} />}>
                  {active.label}
                </Badge>
                <span className="font-mono text-[11px] text-subtle">{active.sub}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{active.detail}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {active.stack.map((tech) => (
                  <Badge key={tech} variant="neutral" size="sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="border-t border-line pt-3 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
              <span className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                Target Roadmap Stages
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {active.stages.map((st) => (
                  <Link
                    key={st.slug}
                    href={`/phases/${st.slug}`}
                    className="group inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface/60 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-sky-400/50 hover:text-accent-text"
                  >
                    <span className="font-mono text-[10px] text-accent-text">{st.num}</span>
                    <span>{st.label}</span>
                    <ArrowUpRight
                      size={12}
                      className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
                      aria-hidden
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
