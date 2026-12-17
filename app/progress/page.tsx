import type { Metadata } from "next";
import { PageHeader } from "@/shared/ui/page-header";
import { JsonLd } from "@/shared/ui/json-ld";
import { ProgressDashboard } from "@/modules/progress/components/progress-dashboard";
import { siteConfig } from "@/shared/config/site";
import { buildProgressJsonLd } from "@/shared/seo/schemas";

const title = "FDE Readiness";
const description =
  "Track your 0–7 year FDE progression from Entry to Pro Max across 60 field milestones and 10 disciplines.";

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
  return (
    <>
      <JsonLd data={buildProgressJsonLd()} />
      <PageHeader
        eyebrow="Readiness"
        title="Your FDE progression."
        description="Stored locally in your browser. Zero tracking."
      />
      <section className="container-page pb-16">
        <ProgressDashboard />
      </section>
    </>
  );
}
