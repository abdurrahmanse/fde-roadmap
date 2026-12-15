import { Reveal } from "./reveal";
import { cn } from "@/shared/lib/cn";

interface PageHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

/** Centered hero block for the top of each page; place inside a Tile. */
export function PageHeader({ eyebrow, title, description, className, children }: PageHeaderProps) {
  return (
    <Reveal className={cn("mx-auto max-w-3xl text-center", className)}>
      {eyebrow && <p className="t-tagline mb-3 text-fg-muted">{eyebrow}</p>}
      <h1 className="t-hero text-balance">{title}</h1>
      {description && <p className="t-lead mt-5 text-pretty text-fg-muted">{description}</p>}
      {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
    </Reveal>
  );
}
