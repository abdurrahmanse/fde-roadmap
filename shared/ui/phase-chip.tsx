import { PhaseGlyph } from "@/shared/lib/icons";
import { cn } from "@/shared/lib/cn";

interface PhaseIconProps {
  icon: string;
  size?: "sm" | "md" | "lg";
  active?: boolean;
  className?: string;
}

const sizes = {
  sm: "size-9 [&>svg]:size-4",
  md: "size-11 [&>svg]:size-5",
  lg: "size-14 [&>svg]:size-6",
};

/** Electric indigo-tinted glass icon badge with subtle inner highlight. */
export function PhaseIcon({ icon, size = "md", active = false, className }: PhaseIconProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border transition-all duration-300 group-hover:scale-105",
        active
          ? "border-indigo-400/50 bg-gradient-to-br from-indigo-500/25 to-violet-500/15 text-accent-text shadow-[0_0_24px_rgba(99,102,241,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]"
          : "border-line bg-pill-bg text-accent-text shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
        sizes[size],
        className,
      )}
    >
      <PhaseGlyph name={icon} aria-hidden />
    </span>
  );
}
