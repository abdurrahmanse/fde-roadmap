import type { Phase } from "@/modules/roadmap/types";

export function PhaseStats({ phase }: { phase: Phase }) {
  const items = [
    { label: "Days", value: phase.days.length },
    { label: "Hours", value: phase.totalHours },
    { label: "Level", value: phase.level },
    { label: "Skills", value: phase.skills.length },
  ];
  return (
    <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
      {items.map((i) => (
        <div key={i.label}>
          <dd className="t-tagline">{i.value}</dd>
          <dt className="t-caption text-fg-muted">{i.label}</dt>
        </div>
      ))}
    </dl>
  );
}
