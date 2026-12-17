import { SpotlightCard } from "@/shared/ui/card";
import { SkillRadar } from "./skill-radar";

export function SkillRadarCard() {
  return (
    <SpotlightCard strong className="p-4 xs:p-5 md:p-7 2xl:p-8">
      <div className="flex items-baseline justify-between">
        <h2 className="text-base font-semibold tracking-tight text-ink">FDE skill radar</h2>
        <span className="font-mono text-xs text-subtle">Target vs You</span>
      </div>
      <div className="mt-6">
        <SkillRadar />
      </div>
    </SpotlightCard>
  );
}
