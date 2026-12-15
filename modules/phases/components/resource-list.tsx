import { ArrowUpRight } from "lucide-react";
import type { Resource } from "@/modules/roadmap/types";

const kindLabel: Record<Resource["kind"], string> = { docs: "Docs", course: "Course", video: "Video", book: "Book", tool: "Tool" };

export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-[18px] border border-line bg-card">
      {resources.map((r) => (
        <li key={r.url}>
          <a href={r.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-black/[0.03]">
            <span>
              <span className="t-body-strong block">{r.title}</span>
              <span className="t-caption text-fg-muted">{kindLabel[r.kind]} · {r.free ? "Free" : "Paid"}</span>
            </span>
            <ArrowUpRight size={18} className="shrink-0 text-fg-muted" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
