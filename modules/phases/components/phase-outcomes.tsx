import { Target } from "lucide-react";
import { SpotlightCard } from "@/shared/ui/card";

export function PhaseOutcomes({ outcomes }: { outcomes: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3.5 xs:grid-cols-2 xs:gap-4 lg:grid-cols-3">
      {outcomes.map((o, i) => (
        <li key={o} className="xs:last:col-span-2 lg:last:col-span-1">
          <SpotlightCard className="h-full p-5">
            <div className="flex items-center justify-between">
              <span className="grid size-7 place-items-center rounded-lg border border-sky-400/30 bg-accent-soft text-accent-text">
                <Target size={14} aria-hidden />
              </span>
              <span className="font-mono text-[11px] text-subtle">0{i + 1}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{o}</p>
          </SpotlightCard>
        </li>
      ))}
    </ul>
  );
}
