import { CheckCircle2, Sparkles } from "lucide-react";
import { SpotlightCard } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import type { PhaseProject } from "@/modules/roadmap/types";

export function PhaseProjectCard({ project }: { project: PhaseProject }) {
  return (
    <SpotlightCard strong className="p-6 md:p-8">
      <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-accent-text uppercase">
        <Sparkles size={14} aria-hidden /> Field Mission
      </div>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink">{project.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.deliverables.map((d) => (
          <li key={d}>
            <Badge variant="accent" icon={<CheckCircle2 size={11} aria-hidden />}>
              {d}
            </Badge>
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
}
