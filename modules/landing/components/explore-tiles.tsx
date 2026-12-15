import Image from "next/image";
import Link from "next/link";
import { Tile } from "@/shared/ui/tile";
import { Reveal } from "@/shared/ui/reveal";

const items = [
  { href: "/projects", title: "Build real projects", text: "Ten portfolio-ready builds, one per phase.", image: "/images/projects.jpg", alt: "Layered frosted glass browser windows" },
  { href: "/resources", title: "Learn from the best", text: "Hand-picked docs, courses and books. Many are free.", image: "/images/resources.jpg", alt: "Floating glass books lit by soft light" },
];

export function ExploreTiles() {
  return (
    <Tile tone="parchment">
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.href} delay={i * 0.08}>
            <Link href={it.href} className="group block overflow-hidden rounded-[18px] bg-card">
              <div className="p-8 text-center">
                <h3 className="t-display-md">{it.title}</h3>
                <p className="t-caption mt-2 text-fg-muted">{it.text}</p>
                <span className="text-link mt-3 inline-block text-[17px]">Explore &rsaquo;</span>
              </div>
              <div className="relative aspect-[16/9]">
                <Image src={it.image} alt={it.alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Tile>
  );
}
