import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/shared/ui/page-header";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";

export const metadata: Metadata = {
  title: "What is an FDE?",
  description: "The forward deployed engineer role, in short.",
};

const pillars = [
  {
    step: "01",
    title: "Discover",
    text: "Sit with customers, cut through ambiguity, and frame the real problem worth solving.",
  },
  {
    step: "02",
    title: "Build & Ship",
    text: "Prototype, integrate APIs and AI workflows, and deliver production software fast.",
  },
  {
    step: "03",
    title: "Feed Back",
    text: "Turn field insights into reusable product capabilities that scale across every customer.",
  },
];

export default function FdePage() {
  return (
    <>
      <PageHeader
        eyebrow="The Role"
        title={
          <>
            What is a <span className="text-electric">Forward Deployed</span> Engineer?
          </>
        }
        description="An engineer embedded alongside the customer — uniting deep frontend craft, product sense, and end-to-end ownership."
      />

      <section className="container-page mx-auto max-w-4xl space-y-12 pb-16">
        <Reveal>
          <div className="glass-strong overflow-hidden rounded-3xl p-2">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[20px]">
              <Image
                src="/images/fde.jpg"
                alt="Two glass islands connected by a luminous bridge"
                fill
                priority
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050a]/75 via-transparent to-transparent"
              />
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <SpotlightCard interactive className="h-full p-6">
                <p className="font-mono text-xs text-indigo-400">{p.step}</p>
                <h2 className="mt-3 text-lg font-semibold tracking-tight text-white">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="flex justify-center pt-4">
          <Link href="/roadmap" className="btn-primary">
            Explore the 10-phase roadmap <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
