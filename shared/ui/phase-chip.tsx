import { getIcon } from "@/shared/lib/icons";
import { cn } from "@/shared/lib/cn";

interface PhaseIconProps {
  icon: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = { sm: "size-9 [&>svg]:size-4", md: "size-12 [&>svg]:size-5", lg: "size-16 [&>svg]:size-7" };

/** Monochrome icon tile: Action Blue is the single accent. */
export function PhaseIcon({ icon, size = "md", className }: PhaseIconProps) {
  const Icon = getIcon(icon);
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center rounded-[11px] bg-primary text-white", sizes[size], className)}>
      <Icon aria-hidden />
    </span>
  );
}
