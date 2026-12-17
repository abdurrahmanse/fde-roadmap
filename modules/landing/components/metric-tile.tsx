import { cn } from "@/shared/lib/cn";

interface MetricTileProps {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  suffix?: string;
  accent?: boolean;
  className?: string;
}

export function MetricTile({ icon, label, value, suffix, accent, className }: MetricTileProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center px-3 py-4 text-center xs:px-4 xs:py-5 2xl:py-6",
        className,
      )}
    >
      <span
        className={cn(
          "mb-2.5 grid size-8 place-items-center rounded-lg border",
          accent
            ? "border-sky-400/35 bg-accent-soft text-accent-text"
            : "border-line bg-pill-bg text-accent-text",
        )}
      >
        {icon}
      </span>
      <p
        className={cn(
          "font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl",
          accent ? "text-accent-text" : "text-ink",
        )}
      >
        {value}
        {suffix && <span className="text-lg font-normal text-subtle">{suffix}</span>}
      </p>
      <p className="mt-1 font-mono text-[11px] tracking-wider text-muted uppercase">{label}</p>
    </div>
  );
}
