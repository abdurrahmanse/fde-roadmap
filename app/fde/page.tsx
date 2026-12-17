import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/shared/ui/page-header";
import { SpotlightCard } from "@/shared/ui/card";
import { SectionDivider } from "@/shared/ui/divider";
import { JsonLd } from "@/shared/ui/json-ld";
import { Reveal } from "@/shared/ui/reveal";
import { FdeFaq } from "@/modules/fde/components/fde-faq";
import { fdeFaqs } from "@/modules/fde/data/faqs";
import { siteConfig } from "@/shared/config/site";

const title = "What is a Forward Deployed Engineer?";
const description =
  "Understand the Forward Deployed Engineer (FDE) role: customer discovery, rapid production frontend engineering, and product feedback.";

export const metadata: Metadata = {
  title: "What is an FDE?",
  description,
  alternates: { canonical: "/fde" },
  openGraph: {
    title: `${title} · ${siteConfig.name}`,
    description,
    url: "/fde",
  },
  twitter: {
    title: `${title} · ${siteConfig.name}`,
    description,
  },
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

const comparisons = [
  {
    role: "Software Engineer",
    focus: "Builds core platform features for all users on an internal roadmap.",
    context: "Optimized for long-term architecture inside the product org.",
    featured: false,
  },
  {
    role: "Forward Deployed Engineer",
    focus: "Ships tailored production outcomes directly alongside customers.",
    context: "Bridges customer discovery, full-stack frontend craft, and product feedback.",
    featured: true,
  },
  {
    role: "Solutions Engineer",
    focus: "Runs technical demos, proofs of concept, and scoping during pre-sales.",
    context: "Focused on closing adoption before handoff to delivery teams.",
    featured: false,
  },
];

export default function FdePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "What is an FDE?",
            item: `${siteConfig.url}/fde`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: fdeFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader
        eyebrow="The Role"
        title={
          <>
            What is a <span className="text-electric">Forward Deployed</span> Engineer?
          </>
        }
        description="An engineer embedded alongside the customer — uniting deep frontend craft, product sense, and end-to-end ownership."
      />

      <section className="container-page space-y-10 pb-12 sm:space-y-12 sm:pb-16 lg:space-y-16 lg:pb-20">
        <Reveal>
          <div className="glass-strong overflow-hidden rounded-2xl p-1.5 sm:rounded-3xl sm:p-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] xs:aspect-[16/10] md:aspect-[16/9] sm:rounded-[20px] 2xl:aspect-[21/10]">
              <Image
                src="/images/fde.jpg"
                alt="Two glass islands connected by a luminous bridge"
                fill
                priority
                sizes="(min-width: 1440px) 1320px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050a]/75 via-transparent to-transparent"
              />
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {pillars.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.08}
              className={i === 2 ? "xs:col-span-2 lg:col-span-1" : undefined}
            >
              <SpotlightCard interactive className="h-full p-5 xs:p-6">
                <p className="font-mono text-xs text-accent-text">{p.step}</p>
                <h2 className="mt-3 text-lg font-semibold tracking-tight text-ink">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <SectionDivider />

        <div className="space-y-5">
          <div className="text-center">
            <p className="font-mono text-xs tracking-widest text-accent-text uppercase">
              Role Comparison
            </p>
            <h2 className="t-heading text-metallic mt-2">How FDE differs</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {comparisons.map((c, i) => (
              <SpotlightCard
                key={c.role}
                interactive
                featured={c.featured}
                className={`h-full p-5 xs:p-6 ${i === 2 ? "xs:col-span-2 lg:col-span-1" : ""}`}
              >
                <h3 className="text-base font-semibold tracking-tight text-ink">{c.role}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.focus}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{c.context}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>

        <SectionDivider />

        <div className="space-y-5">
          <div className="text-center">
            <p className="font-mono text-xs tracking-widest text-accent-text uppercase">FAQ</p>
            <h2 className="t-heading text-metallic mt-2">Common questions</h2>
          </div>
          <FdeFaq />
        </div>

        <div className="flex justify-center pt-2">
          <Link href="/roadmap" className="btn-primary">
            Explore the 10-phase roadmap <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
