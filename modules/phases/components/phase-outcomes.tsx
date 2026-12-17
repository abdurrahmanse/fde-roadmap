import { SpotlightCard } from "@/shared/ui/card";

export function PhaseOutcomes({ outcomes }: { outcomes: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3.5 xs:grid-cols-2 xs:gap-4 lg:grid-cols-3">
      {outcomes.map((o, i) => (
        <li key={o} className="xs:last:col-span-2 lg:last:col-span-1">
          <SpotlightCard className="h-full p-5">
            <p className="font-mono text-[11px] text-accent-text">0{i + 1}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{o}</p>
          </SpotlightCard>
        </li>
      ))}
    </ul>
  );
}
