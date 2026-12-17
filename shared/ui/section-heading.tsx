import { cn } from "@/shared/lib/cn";
import { Badge } from "./badge";

export function SectionHeading({
  eyebrow,
  icon,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  icon?: React.ReactNode;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-12 max-w-2xl",
        centered && "mx-auto flex flex-col items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <Badge variant="accent" dot icon={icon} className="mb-4 uppercase tracking-wider">
          {eyebrow}
        </Badge>
      )}
      <h2 className="t-display text-metallic text-balance">{title}</h2>
      {description && <p className="t-lead mt-4 text-pretty text-muted">{description}</p>}
    </div>
  );
}
