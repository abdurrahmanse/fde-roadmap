import Link from "next/link";
import { ArrowUpRight, Blocks, Clock, Compass, ShieldCheck, Zap } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { fdePageCopy, fieldSprintSteps, type FieldSprintStep } from "../data/content";

function SprintIcon({ icon }: { icon: FieldSprintStep["icon"] }) {
  switch (icon) {
    case "compass":
      return <Compass size={16} aria-hidden />;
    case "zap":
      return <Zap size={16} aria-hidden />;
    case "shield-check":
      return <ShieldCheck size={16} aria-hidden />;
    case "blocks":
      return <Blocks size={16} aria-hidden />;
  }
}

export function FdeFieldSprint() {
  return (
    <section className="container-page py-10 sm:py-14 lg:py-16">
      <SectionHeading
        eyebrow={fdePageCopy.sprintSection.eyebrow}
        icon={<Clock size={12} aria-hidden />}
        title={fdePageCopy.sprintSection.title}
        description={fdePageCopy.sprintSection.description}
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-3.5 xs:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {fieldSprintSteps.map((item) => (
            <Link
              key={item.step}
              href={item.href}
              className="group block h-full rounded-2xl focus-visible:outline-2"
            >
              <SpotlightCard
                interactive
                featured={item.step === "04"}
                className="flex h-full flex-col justify-between p-4 xs:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-9 items-center justify-center rounded-xl border border-line bg-pill-bg text-accent-text transition-transform duration-300 group-hover:scale-105">
                      <SprintIcon icon={item.icon} />
                    </span>
                    <Badge variant="accent" size="sm">
                      {item.window}
                    </Badge>
                  </div>

                  <p className="mt-4 font-mono text-[10px] tracking-wider text-subtle uppercase">
                    Step {item.step}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-3.5 text-xs">
                  <span className="truncate font-mono text-[11px] text-muted">{item.output}</span>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-accent-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </div>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
