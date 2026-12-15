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

/** Electric indigo-tinted glass icon badge. */
export function PhaseIcon({ icon, size = "md", active = false, className }: PhaseIconProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl border transition-all duration-300",
        active
          ? "border-indigo-400/50 bg-accent-soft text-accent-text shadow-[0_0_24px_rgba(99,102,241,0.35)]"
          : "border-line bg-pill-bg text-accent-text",
        sizes[size],
        className,
      )}
    >
      <PhaseGlyph name={icon} aria-hidden />
    </span>
  );
}
