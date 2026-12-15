import type { Metadata } from "next";
import Image from "next/image";
import { Tile } from "@/shared/ui/tile";
import { Card } from "@/shared/ui/card";
import { PageHeader } from "@/shared/ui/page-header";
import { SectionHeading } from "@/shared/ui/section-heading";
import { Accordion } from "radix-ui";
import { ChevronDown } from "lucide-react";

export const metadata: Metadata = { title: "What is an FDE?", description: "The forward deployed engineer role, explained." };

const compare = [
  { role: "Software Engineer", focus: "Builds the core product for many customers", context: "Inside the company, with a roadmap" },
  { role: "Forward Deployed Engineer", focus: "Delivers working solutions for specific customers", context: "Embedded with the customer, solving the real problem" },
  { role: "Solutions Engineer", focus: "Demos and scopes during the sale", context: "Pre-sales, customer-facing" },
];

const faqs = [
  { q: "Why frontend for an FDE?", a: "The interface is where customers feel the product. Fast, polished, accessible UI built around their workflow is often the highest-leverage thing an FDE ships." },
  { q: "Do I need backend skills?", a: "Enough to integrate: APIs, auth, data modeling and deployments. This roadmap covers them in Phases 5, 7 and 9." },
  { q: "How does AI fit in?", a: "FDEs increasingly wire LLMs into customer workflows. Phase 10 covers tool calling, streaming and evaluation." },
  { q: "How long does the roadmap take?", a: "Sixty focused days at roughly three hours per day. Many learners spread it over four to six months." },
];

export default function FdePage() {
  return (
    <>
      <Tile tone="parchment" className="pt-16 pb-14">
        <PageHeader eyebrow="The role" title="What is a forward deployed engineer?" description="An engineer who works at the customer's side, combining product skill, communication and ownership to deliver outcomes." />
      </Tile>
      <Tile tone="dark">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]">
            <Image src="/images/fde.jpg" alt="Two glass islands joined by a glowing bridge" fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="t-display text-balance">A bridge between product and problem.</h2>
            <ul className="t-lead mt-6 space-y-3 text-fg-muted">
              <li>Discover what the customer really needs</li>
              <li>Build and integrate fast, in production</li>
              <li>Feed learnings back to the product team</li>
            </ul>
          </div>
        </div>
      </Tile>
      <Tile tone="light">
        <SectionHeading title="How it differs" />
        <div className="grid gap-5 md:grid-cols-3">
          {compare.map((c, i) => (
            <Card key={c.role} className={i === 1 ? "border-primary" : undefined}>
              <h3 className="t-tagline">{c.role}</h3>
              <p className="t-caption mt-3">{c.focus}</p>
              <p className="t-caption mt-2 text-fg-muted">{c.context}</p>
            </Card>
          ))}
        </div>
      </Tile>
      <Tile tone="parchment">
        <SectionHeading title="Common questions" />
        <Accordion.Root type="single" collapsible className="mx-auto max-w-2xl divide-y divide-line overflow-hidden rounded-[18px] border border-line bg-white">
          {faqs.map((f) => (
            <Accordion.Item key={f.q} value={f.q}>
              <Accordion.Header>
                <Accordion.Trigger className="group t-body-strong flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                  {f.q}
                  <ChevronDown size={18} className="shrink-0 transition-transform group-data-[state=open]:rotate-180" aria-hidden />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="t-caption px-5 pb-5 text-fg-muted">{f.a}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </Tile>
    </>
  );
}
