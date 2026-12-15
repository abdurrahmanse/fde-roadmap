import { cn } from "@/shared/lib/cn";

export function SectionHeading({ title, description, className }: { title: string; description?: string; className?: string }) {
  return (
    <div className={cn("mx-auto mb-12 max-w-2xl text-center", className)}>
      <h2 className="t-display text-balance">{title}</h2>
      {description && <p className="t-lead mt-4 text-fg-muted">{description}</p>}
    </div>
  );
}
