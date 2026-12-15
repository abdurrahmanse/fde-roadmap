import type { Metadata } from "next";
import { PageHeader } from "@/shared/ui/page-header";
import { ProgressDashboard } from "@/modules/progress/components/progress-dashboard";

export const metadata: Metadata = {
  title: "Progress",
  description: "Track your day-by-day journey.",
};

export default function ProgressPage() {
  return (
    <>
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
