import { ArrowUpRight, BookOpen, FileText, GraduationCap, PlayCircle, Wrench } from "lucide-react";
import type { Resource } from "@/modules/roadmap/types";
import { resourceKindLabel } from "../data/resource-kinds";

function ResourceKindIcon({ kind }: { kind: Resource["kind"] }) {
  const props = { size: 16, className: "text-accent-text", "aria-hidden": true as const };
  switch (kind) {
    case "docs":
      return <FileText {...props} />;
    case "course":
      return <GraduationCap {...props} />;
    case "video":
      return <PlayCircle {...props} />;
    case "book":
      return <BookOpen {...props} />;
    case "tool":
      return <Wrench {...props} />;
  }
}

export function PhaseResourcesList({ resources }: { resources: Resource[] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-accent-text uppercase">
        <BookOpen size={14} aria-hidden /> Curated Resources
      </div>
      <ul className="glass divide-y divide-line overflow-hidden rounded-2xl">
        {resources.map((r) => (
          <li key={r.url}>
            <a
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-pill-bg sm:px-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-pill-bg">
                  <ResourceKindIcon kind={r.kind} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink transition-colors group-hover:text-accent-text">
                    {r.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-subtle">
                    {resourceKindLabel[r.kind]} · {r.free ? "Free" : "Paid"}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
                aria-hidden
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
