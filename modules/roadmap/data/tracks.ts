import type { Phase } from "../types";

export type TrackFilter = "all" | "entry" | "mid" | "senior" | "pro-max";

export const journeyTracks: { id: TrackFilter; label: string; range: string }[] = [
  { id: "all", label: "All Stages", range: "0–7y" },
  { id: "entry", label: "Entry", range: "0–1y" },
  { id: "mid", label: "Mid", range: "1–3y" },
  { id: "senior", label: "Senior", range: "3–5y" },
  { id: "pro-max", label: "Pro Max", range: "5–7y+" },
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
  if (track === "entry") return phase.level === "Entry";
  if (track === "mid") return phase.level === "Mid";
  if (track === "senior") return phase.level === "Senior";
  return phase.level === "Pro Max";
}

export function getBentoLayout(phase: Phase, track: TrackFilter, visibleCount: number) {
  const span =
    track === "all"
      ? (allSpanClass[phase.order] ?? "lg:col-span-4")
      : visibleCount === 2
        ? "lg:col-span-6"
        : "lg:col-span-4";
  const wide = span === "lg:col-span-7" || span === "lg:col-span-6";
  const featured = phase.order === 1 || phase.order === 10;
  const tabletSpan =
    track === "all" && featured
      ? "md:col-span-2"
      : visibleCount === 3 && phase.order === 3
        ? "md:col-span-2"
        : "";

  return { span, tabletSpan, wide, featured };
}
