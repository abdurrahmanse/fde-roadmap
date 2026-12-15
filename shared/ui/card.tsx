import { cn } from "@/shared/lib/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

/** store-utility-card: radius 18, padding 24, tile-aware surface. No shadows. */
export function Card({ className, interactive, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[18px] border border-line bg-card p-6",
        interactive && "transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
      {...props}
    />
  );
}
