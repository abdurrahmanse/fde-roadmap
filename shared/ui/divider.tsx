import { cn } from "@/shared/lib/cn";

export function SectionDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("container-page py-2", className)}>
      <div className="hairline-glow" />
    </div>
  );
}
