import { SpotlightCard } from "@/shared/ui/card";
import { fdeComparisons, fdePageCopy } from "../data/content";

export function FdeComparisonGrid() {
  return (
    <div className="space-y-5">
      <div className="text-center">
        <p className="font-mono text-xs tracking-widest text-accent-text uppercase">
          {fdePageCopy.comparisonSection.eyebrow}
        </p>
        <h2 className="t-heading text-metallic mt-2">{fdePageCopy.comparisonSection.title}</h2>
      </div>
      <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {fdeComparisons.map((c, i) => (
          <SpotlightCard
            key={c.role}
            interactive
            featured={c.featured}
            className={`h-full p-5 xs:p-6 ${i === 2 ? "xs:col-span-2 lg:col-span-1" : ""}`}
          >
            <h3 className="text-base font-semibold tracking-tight text-ink">{c.role}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.focus}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">{c.context}</p>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
