import { Radar } from "lucide-react";
import { SpotlightCard } from "@/shared/ui/card";
import { SkillRadar } from "./skill-radar";

export function SkillRadarCard() {
  return (
    <SpotlightCard strong className="min-w-0 p-4 xs:p-5 md:p-7 2xl:p-8">
      <div className="flex items-center justify-between">
        <h2 className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-ink">
          <Radar size={16} className="text-accent-text" aria-hidden />
          FDE 10-discipline radar
        </h2>
        <span className="font-mono text-xs text-subtle">Pro Max vs You</span>
      </div>
      <div className="mt-6">
        <SkillRadar />
      </div>
    </SpotlightCard>
  );
}
