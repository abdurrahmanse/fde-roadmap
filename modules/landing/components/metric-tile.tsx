import { cn } from "@/shared/lib/cn";

interface MetricTileProps {
  label: string;
  value: React.ReactNode;
  suffix?: string;
  accent?: boolean;
  className?: string;
}

export function MetricTile({ label, value, suffix, accent, className }: MetricTileProps) {
  return (
    <div className={cn("px-3 py-3.5 text-center xs:px-4 xs:py-4 md:py-5 2xl:py-6", className)}>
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
