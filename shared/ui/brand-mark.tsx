import { cn } from "@/shared/lib/cn";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "size-6 rounded-md",
  md: "size-7 rounded-lg",
  lg: "size-11 rounded-xl",
};

/** Geometric FDE Forward-Path Prism brand emblem in Cobalt-Cyan. */
export function BrandMark({ size = "md", className }: BrandMarkProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden bg-gradient-to-br from-blue-600 via-sky-600 to-cyan-500 text-white shadow-[0_0_18px_rgba(14,165,233,0.48)] ring-1 ring-white/25",
        sizeClasses[size],
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-1 top-0 h-px bg-gradient-to-r from-transparent via-white/65 to-transparent"
      />
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={size === "sm" ? "size-4" : size === "lg" ? "size-7" : "size-5"}
      >
        <path
          d="M7.5 22L13.5 13L18 17.5L24.5 9.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.5 9.5H24.5V14.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="7.5" cy="22" r="2.2" fill="currentColor" />
        <circle cx="13.5" cy="13" r="1.8" fill="#bae6fd" />
      </svg>
    </span>
  );
}
