import { cn } from "@/shared/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div className={cn("mb-12 max-w-2xl", centered && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className="mb-3 font-mono text-xs tracking-widest text-accent-text uppercase">{eyebrow}</p>
      )}
      <h2 className="t-display text-metallic text-balance">{title}</h2>
      {description && <p className="t-lead mt-4 text-pretty text-muted">{description}</p>}
    </div>
  );
}
