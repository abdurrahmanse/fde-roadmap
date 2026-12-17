import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { fdePillars } from "../data/content";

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
            <p className="font-mono text-xs text-accent-text">{p.step}</p>
            <h2 className="mt-3 text-lg font-semibold tracking-tight text-ink">{p.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  );
}
