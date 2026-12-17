import { Hammer, Radar, RefreshCw } from "lucide-react";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { fdePillars } from "../data/content";

function PillarIcon({ step }: { step: string }) {
  switch (step) {
    case "01":
      return <Radar size={18} aria-hidden />;
    case "02":
      return <Hammer size={18} aria-hidden />;
    default:
      return <RefreshCw size={18} aria-hidden />;
  }
}

export function FdePillarsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {fdePillars.map((p, i) => (
        <Reveal
          key={p.title}
          delay={i * 0.08}
          className={i === 2 ? "xs:col-span-2 lg:col-span-1" : undefined}
        >
          <SpotlightCard interactive className="h-full p-5 xs:p-6">
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-xl border border-sky-400/35 bg-accent-soft text-accent-text">
                <PillarIcon step={p.step} />
              </span>
              <span className="font-mono text-xs text-subtle">{p.step}</span>
            </div>
            <h2 className="mt-4 text-lg font-semibold tracking-tight text-ink">{p.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  );
}
