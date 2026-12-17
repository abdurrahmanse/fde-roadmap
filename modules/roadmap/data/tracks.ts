import type { Phase } from "../types";

export type TrackFilter = "all" | "foundations" | "engineering" | "field";

export const journeyTracks: { id: TrackFilter; label: string; range: string }[] = [
  { id: "all", label: "All Phases", range: "01–10" },
  { id: "foundations", label: "Foundations", range: "01–03" },
  { id: "engineering", label: "Engineering", range: "04–08" },
  { id: "field", label: "Production & FDE", range: "09–10" },
];

const allSpanClass: Record<number, string> = {
  1: "lg:col-span-7",
  2: "lg:col-span-5",
  3: "lg:col-span-4",
  4: "lg:col-span-4",
  5: "lg:col-span-4",
  6: "lg:col-span-5",
  7: "lg:col-span-7",
  8: "lg:col-span-4",
  9: "lg:col-span-4",
  10: "lg:col-span-4",
};

export function matchesTrack(phase: Phase, track: TrackFilter) {
  if (track === "all") return true;
  if (track === "foundations") return phase.order <= 3;
  if (track === "engineering") return phase.order >= 4 && phase.order <= 8;
  return phase.order >= 9;
}

export function getBentoLayout(phase: Phase, track: TrackFilter, visibleCount: number) {
  const span =
    track === "all"
      ? (allSpanClass[phase.order] ?? "lg:col-span-4")
      : visibleCount === 2
        ? "lg:col-span-6"
        : visibleCount === 3
          ? "lg:col-span-4"
          : phase.order === 4 || phase.order === 5
            ? "lg:col-span-6"
            : "lg:col-span-4";
  const wide = span === "lg:col-span-7" || span === "lg:col-span-6";
  const featured = phase.order === 1 || phase.order === 10;
  const tabletSpan = track === "all" && featured ? "md:col-span-2" : "";

  return { span, tabletSpan, wide, featured };
}
