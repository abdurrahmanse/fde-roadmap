import type { Metadata } from "next";
import { PageHeader } from "@/shared/ui/page-header";
import { JsonLd } from "@/shared/ui/json-ld";
import { ProgressDashboard } from "@/modules/progress/components/progress-dashboard";
import { siteConfig } from "@/shared/config/site";

const title = "Progress Tracker";
const description =
  "Track your 60-day FDE Roadmap progress with completion stats, phase bar charts, and a live FDE skill radar.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/progress" },
  openGraph: {
    title: `${title} · ${siteConfig.name}`,
    description,
    url: "/progress",
  },
  twitter: {
    title: `${title} · ${siteConfig.name}`,
    description,
  },
};

export default function ProgressPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Progress",
        item: `${siteConfig.url}/progress`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader
        eyebrow="Progress"
        title="Your journey so far."
        description="Stored privately in your browser. Nothing leaves your device."
      />
      <section className="container-page pb-16">
        <ProgressDashboard />
      </section>
    </>
  );
}
