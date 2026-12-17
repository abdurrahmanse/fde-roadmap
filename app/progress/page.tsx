import type { Metadata } from "next";
import { ProgressDashboard } from "@/modules/progress/components/progress-dashboard";
import { siteConfig } from "@/shared/config/site";
import { buildProgressJsonLd } from "@/shared/seo/schemas";
import { JsonLd } from "@/shared/ui/json-ld";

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
      <ProgressDashboard />
    </>
  );
}
