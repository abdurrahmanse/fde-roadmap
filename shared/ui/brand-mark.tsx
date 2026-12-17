import { cn } from "@/shared/lib/cn";

interface BrandMarkProps {
  size?: "sm" | "md";
  className?: string;
}

/** Custom geometric forward-path prism logo mark. */
export function BrandMark({ size = "md", className }: BrandMarkProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-lg bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-600 text-white shadow-[0_0_18px_rgba(99,102,241,0.5)] ring-1 ring-white/25",
        size === "sm" ? "size-6 rounded-md" : "size-7 rounded-lg",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={size === "sm" ? "size-3.5" : "size-4"}
      >
        <path
          d="M5 17L11.5 6.5L14.5 11.5L19 7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 7H19V10.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
