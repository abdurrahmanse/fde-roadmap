import { Crown, Equal, Plus } from "lucide-react";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { fdePageCopy } from "../data/content";

export function FdeFormulaStrip() {
  return (
    <Reveal>
      <SpotlightCard strong className="p-4 xs:p-5 sm:p-6">
        <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.15fr]">
          {fdePageCopy.formula.map((item, idx) => (
            <div key={item.label} className="contents">
              <div className="rounded-xl border border-line bg-pill-bg px-4 py-3 text-center">
                <p className="font-mono text-sm font-semibold text-ink">{item.label}</p>
                <p className="mt-0.5 text-xs text-muted">{item.sub}</p>
              </div>
              <span className="hidden justify-center text-subtle md:flex" aria-hidden>
                {idx < fdePageCopy.formula.length - 1 ? <Plus size={16} /> : <Equal size={16} />}
              </span>
            </div>
          ))}

          <div className="flex flex-col items-center rounded-xl border border-sky-400/45 bg-accent-soft px-4 py-3 text-center">
            <p className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-accent-text">
              <Crown size={14} aria-hidden />
              {fdePageCopy.formulaResult.label}
            </p>
            <p className="mt-0.5 text-xs text-ink-soft">{fdePageCopy.formulaResult.sub}</p>
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  );
}
