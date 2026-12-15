import { Tile } from "@/shared/ui/tile";
import { SectionHeading } from "@/shared/ui/section-heading";
import { Reveal } from "@/shared/ui/reveal";
import { PhaseCard } from "@/modules/phases/components/phase-card";
import { phases } from "@/modules/roadmap/data";

export function PhaseGrid() {
  return (
    <Tile tone="light">
      <SectionHeading title="Ten phases. Zero guesswork." description="Each phase ends with a shippable project you can put in your portfolio." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {phases.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.06}>
            <PhaseCard phase={p} />
          </Reveal>
        ))}
      </div>
    </Tile>
  );
}
