import { cn } from "@/shared/lib/cn";

type Tone = "light" | "parchment" | "dark" | "black";

interface TileProps extends React.HTMLAttributes<HTMLElement> {
  tone?: Tone;
  /** Inner container width wrapper. */
  contained?: boolean;
}

/** Full-bleed alternating canvas (product-tile in DESIGN.md). */
export function Tile({ tone = "light", contained = true, className, children, ...props }: TileProps) {
  return (
    <section className={cn(`tile-${tone}`, "py-20 overflow-hidden", className)} {...props}>
      {contained ? <div className="container-page">{children}</div> : children}
    </section>
  );
}
