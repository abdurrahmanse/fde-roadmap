import { Reveal } from "./reveal";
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
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-accent-soft px-3.5 py-1 text-xs font-medium tracking-wider text-accent-text uppercase">
            <span className="size-1.5 rounded-full bg-accent-bright shadow-[0_0_8px_#818cf8]" />
            {eyebrow}
          </div>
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
