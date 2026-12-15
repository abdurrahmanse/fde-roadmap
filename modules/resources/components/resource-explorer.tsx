"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import { ToggleGroup } from "radix-ui";
import { ArrowUpRight, Search } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";
import { cn } from "@/shared/lib/cn";
import { allResources } from "@/modules/roadmap/selectors";
import type { ResourceKind } from "@/modules/roadmap/types";

const kinds: { value: ResourceKind | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "docs", label: "Docs" },
  { value: "course", label: "Courses" },
  { value: "book", label: "Books" },
  { value: "tool", label: "Tools" },
];

const fuse = new Fuse(allResources, { keys: ["title", "phaseTitle", "kind"], threshold: 0.35 });

export function ResourceExplorer() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<ResourceKind | "all">("all");
  const [freeOnly, setFreeOnly] = useState(false);
  const setQueryDebounced = useDebouncedCallback(setQuery, 150);

  const results = useMemo(() => {
    const base = query ? fuse.search(query).map((r) => r.item) : allResources;
    return base.filter((r) => (kind === "all" || r.kind === kind) && (!freeOnly || r.free));
  }, [query, kind, freeOnly]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label className="relative block md:w-96">
          <span className="sr-only">Search resources</span>
          <Search size={16} className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-muted-48" aria-hidden />
          <input
            type="search"
            placeholder="Search resources"
            onChange={(e) => setQueryDebounced(e.target.value)}
            className="h-11 w-full rounded-full border border-hairline bg-white pr-5 pl-10 text-[17px] outline-none focus:border-primary"
          />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <ToggleGroup.Root type="single" value={kind} onValueChange={(v) => v && setKind(v as ResourceKind | "all")} aria-label="Filter by type" className="flex flex-wrap gap-2">
            {kinds.map((k) => (
              <ToggleGroup.Item key={k.value} value={k.value} className="t-caption rounded-full border border-hairline bg-white px-4 py-2 data-[state=on]:border-ink data-[state=on]:bg-ink data-[state=on]:text-white">
                {k.label}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
          <button
            type="button"
            aria-pressed={freeOnly}
            onClick={() => setFreeOnly((f) => !f)}
            className={cn("t-caption rounded-full border px-4 py-2", freeOnly ? "border-primary bg-primary text-white" : "border-hairline bg-white")}
          >
            Free only
          </button>
        </div>
      </div>

      <p className="t-caption mb-4 text-fg-muted" aria-live="polite">{results.length} resources</p>
      <ul className="grid gap-4 md:grid-cols-2">
        {results.map((r) => (
          <li key={r.url}>
            <a href={r.url} target="_blank" rel="noreferrer" className="group flex h-full items-start justify-between gap-4 rounded-[18px] border border-line bg-white p-5 transition-transform hover:-translate-y-0.5">
              <span>
                <span className="t-fine text-fg-muted uppercase">{r.kind} · {r.free ? "Free" : "Paid"}</span>
                <span className="t-body-strong mt-1 block">{r.title}</span>
                <span className="t-caption text-fg-muted">{r.phaseTitle}</span>
              </span>
              <ArrowUpRight size={18} className="shrink-0 text-fg-muted" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className="t-lead py-16 text-center text-fg-muted">Nothing matches. Try another search.</p>}
    </div>
  );
}
