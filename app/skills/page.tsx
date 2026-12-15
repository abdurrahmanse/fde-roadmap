import type { Metadata } from "next";
import { Tile } from "@/shared/ui/tile";
import { Card } from "@/shared/ui/card";
import { PageHeader } from "@/shared/ui/page-header";
import { SectionHeading } from "@/shared/ui/section-heading";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { SkillRadar } from "@/modules/skills/components/skill-radar";
import { phases } from "@/modules/roadmap/data";

export const metadata: Metadata = { title: "Skills", description: "The skill map you build across the roadmap." };

export default function SkillsPage() {
  return (
    <>
      <Tile tone="parchment" className="pt-16 pb-14">
        <PageHeader eyebrow="Skills" title="The skills you will own." description="The dashed shape is where the roadmap takes you. The blue shape is where you are today." />
      </Tile>
      <Tile tone="light">
        <Card className="mx-auto max-w-3xl bg-white"><SkillRadar /></Card>
      </Tile>
      <Tile tone="parchment">
        <SectionHeading title="Skill matrix" description="Every skill, mapped to the phase that teaches it." />
        <div className="grid gap-5 md:grid-cols-2">
          {phases.map((p) => (
            <Card key={p.slug}>
              <div className="flex items-center gap-3">
                <PhaseIcon icon={p.icon} size="sm" />
                <h3 className="t-body-strong">{p.title}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.skills.map((s) => <span key={s} className="t-caption rounded-full border border-line px-3 py-1">{s}</span>)}
              </div>
            </Card>
          ))}
        </div>
      </Tile>
    </>
  );
}
