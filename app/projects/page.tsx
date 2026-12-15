import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Tile } from "@/shared/ui/tile";
import { Card } from "@/shared/ui/card";
import { PageHeader } from "@/shared/ui/page-header";
import { allProjects } from "@/modules/roadmap/selectors";

export const metadata: Metadata = { title: "Projects", description: "Ten portfolio projects, one per phase." };

export default function ProjectsPage() {
  return (
    <>
      <Tile tone="black" className="pt-16 pb-0 text-center">
        <PageHeader eyebrow="Projects" title="Ten things you will ship." description="Each phase ends with a real project. Together they form a portfolio that proves your skills." />
        <div className="relative mx-auto mt-14 aspect-[16/7] max-w-5xl overflow-hidden rounded-t-[18px]">
          <Image src="/images/projects.jpg" alt="Layered glass browser windows" fill priority sizes="1024px" className="object-cover" />
        </div>
      </Tile>
      <Tile tone="light">
        <div className="grid gap-5 md:grid-cols-2">
          {allProjects.map((p) => (
            <Card key={p.phaseSlug} interactive className="flex flex-col">
              <p className="t-caption text-fg-muted">Project {String(p.order).padStart(2, "0")} · {p.level}</p>
              <h2 className="t-tagline mt-1">{p.title}</h2>
              <p className="t-caption mt-2 text-fg-muted">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.deliverables.map((d) => <li key={d} className="t-fine rounded-full border border-line bg-white px-2.5 py-1">{d}</li>)}
              </ul>
              <Link href={`/phases/${p.phaseSlug}#project`} className="text-link mt-5 text-[15px]">From {p.phaseTitle} &rsaquo;</Link>
            </Card>
          ))}
        </div>
      </Tile>
    </>
  );
}
