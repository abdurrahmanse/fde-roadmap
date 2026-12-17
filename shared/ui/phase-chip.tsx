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

/** Cobalt-to-Cyan tinted glass icon badge with subtle inner highlight. */
export function PhaseIcon({ icon, size = "md", active = false, className }: PhaseIconProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border transition-all duration-300 group-hover:scale-105",
        active
          ? "border-sky-400/45 bg-gradient-to-br from-blue-500/20 to-cyan-500/15 text-accent-text shadow-[0_0_24px_rgba(56,189,248,0.3),inset_0_1px_0_rgba(255,255,255,0.2)]"
          : "border-line bg-pill-bg text-accent-text shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
        sizes[size],
        className,
      )}
    >
      <PhaseGlyph name={icon} aria-hidden />
    </span>
  );
}
