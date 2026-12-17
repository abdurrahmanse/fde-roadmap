import { Reveal } from "./reveal";
import { Badge } from "./badge";
import { cn } from "@/shared/lib/cn";

interface PageHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  align?: "center" | "left";
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
  align = "center",
  children,
}: PageHeaderProps) {
  const centered = align === "center";
  return (
    <header
      className={cn(
        "container-page pt-24 pb-10 xs:pt-28 sm:pt-32 sm:pb-12 md:pt-40 md:pb-16",
        centered && "text-center",
        className,
      )}
    >
      <Reveal className={cn(centered && "mx-auto flex flex-col items-center")}>
        {eyebrow && (
          <Badge variant="accent" dot className="mb-5 uppercase tracking-wider">
            {eyebrow}
          </Badge>
        )}
        <h1 className="t-hero text-metallic max-w-4xl text-balance">{title}</h1>
        {description && (
          <p className="t-lead mt-5 max-w-2xl text-pretty text-muted">{description}</p>
        )}
        {children && (
          <div className={cn("mt-8 flex flex-wrap gap-3", centered && "justify-center")}>
            {children}
          </div>
        )}
      </Reveal>
    </header>
  );
}
