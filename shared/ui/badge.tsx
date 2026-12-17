import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border font-mono tracking-wide transition-colors",
  {
    variants: {
      variant: {
        accent: "border-sky-400/30 bg-accent-soft text-accent-text",
        neutral: "border-line bg-pill-bg text-ink-soft",
        outline: "border-line text-muted",
        success: "border-emerald-400/40 bg-emerald-500/15 text-emerald-500 dark:text-emerald-300",
      },
      size: {
        sm: "px-2 py-0.5 text-[10px]",
        md: "px-3 py-1 text-[11px]",
      },
    },
    defaultVariants: {
      variant: "neutral",
      size: "md",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
  icon?: React.ReactNode;
}

export function Badge({ className, variant, size, dot, icon, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot && (
        <span
          aria-hidden
          className="size-1.5 shrink-0 rounded-full bg-accent-bright shadow-[0_0_8px_#38bdf8]"
        />
      )}
      {icon}
      {children}
    </span>
  );
}
