import { fdeFaqs } from "@/modules/fde/data/faqs";
import { phases, totalHours } from "@/modules/roadmap/data";
import type { Phase } from "@/modules/roadmap/types";
import { siteConfig } from "@/shared/config/site";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbList(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
      },
      {
        "@type": "Course",
        name: `${siteConfig.name}: 0–7 Year Entry to Pro Max FDE Formula`,
        description: siteConfig.description,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        educationalLevel: "Entry to Pro Max (0–7+ Years)",
        timeRequired: `PT${totalHours}H`,
        numberOfCredits: phases.length,
        hasPart: phases.map((p) => ({
          "@type": "LearningResource",
          position: p.order,
          name: p.title,
          description: p.summary,
          url: `${siteConfig.url}/phases/${p.slug}`,
        })),
      },
    ],
  };
}

export function buildRoadmapJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbList([
        { name: "Home", url: siteConfig.url },
        { name: "Roadmap", url: `${siteConfig.url}/roadmap` },
      ]),
      {
        "@type": "ItemList",
        name: "FDE 10-Stage Curriculum (0–7 Years)",
        numberOfItems: phases.length,
        itemListElement: phases.map((p) => ({
          "@type": "ListItem",
          position: p.order,
          name: p.title,
          url: `${siteConfig.url}/phases/${p.slug}`,
        })),
      },
    ],
  };
}

export function buildFdeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbList([
        { name: "Home", url: siteConfig.url },
        { name: "What is an FDE?", url: `${siteConfig.url}/fde` },
      ]),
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
}

export function buildProgressJsonLd() {
  return {
    "@context": "https://schema.org",
    ...buildBreadcrumbList([
      { name: "Home", url: siteConfig.url },
      { name: "Readiness", url: `${siteConfig.url}/progress` },
    ]),
  };
}

export function buildPhaseJsonLd(phase: Phase) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbList([
        { name: "Home", url: siteConfig.url },
        { name: "Roadmap", url: `${siteConfig.url}/roadmap` },
        { name: phase.title, url: `${siteConfig.url}/phases/${phase.slug}` },
      ]),
      {
        "@type": "LearningResource",
        name: `Stage ${String(phase.order).padStart(2, "0")}: ${phase.title} (${phase.years})`,
        description: phase.summary,
        educationalLevel: `${phase.level} (${phase.years})`,
        timeRequired: `PT${phase.totalHours}H`,
        teaches: phase.skills,
        url: `${siteConfig.url}/phases/${phase.slug}`,
      },
    ],
  };
}
