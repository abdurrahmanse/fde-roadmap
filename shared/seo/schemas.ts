import { fdeFaqs } from "@/modules/fde/data/faqs";
import { phases, totalDays, totalHours } from "@/modules/roadmap/data";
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
        name: `${siteConfig.name}: ${totalDays}-Day Frontend to FDE Curriculum`,
        description: siteConfig.description,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        educationalLevel: "Beginner to Advanced",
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
        name: "FDE 10-Phase Curriculum",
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
      { name: "Progress", url: `${siteConfig.url}/progress` },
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
        name: `Phase ${String(phase.order).padStart(2, "0")}: ${phase.title}`,
        description: phase.summary,
        educationalLevel: phase.level,
        timeRequired: `PT${phase.totalHours}H`,
        teaches: phase.skills,
        url: `${siteConfig.url}/phases/${phase.slug}`,
      },
    ],
  };
}
