import type { PhaseDraft } from "../../types";

export const cloudDeployment: PhaseDraft = {
  slug: "cloud-deployment",
  title: "Cloud & Field Deploy",
  shortTitle: "Cloud",
  tagline: "Deploy into client VPCs, Kubernetes, and air-gapped clusters.",
  summary: "Multi-stage Docker, Kubernetes, Terraform IaC, private networking, and customer-hosted deploys.",
  icon: "cloud",
  accent: "violet",
  level: "Mid",
  years: "Yr 2.5–3",
  skills: ["Docker", "Kubernetes", "Terraform", "VPC / PrivateLink", "CI/CD"],
  outcomes: [
    "Containerize multi-service stacks cleanly",
    "Provision reproducible client environments with Terraform",
    "Debug private VPC DNS, ingress, and Helm charts on site",
  ],
  prerequisites: ["enterprise-data"],
  project: {
    title: "Customer-VPC Deployment Kit",
    description: "Package an app + worker + Postgres stack with Terraform, Helm, and automated health checks.",
    deliverables: ["Terraform module", "Helm chart", "Zero-secret CI"],
  },
  resources: [
    { title: "Docker Best Practices", url: "https://docs.docker.com/build/building/best-practices/", kind: "docs", free: true },
    { title: "Kubernetes Basics", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/", kind: "docs", free: true },
    { title: "Terraform Tutorials", url: "https://developer.hashicorp.com/terraform/tutorials", kind: "course", free: true },
  ],
  days: [
    { title: "Lean multi-stage containers", topics: ["Distroless", "Layer caching", "Non-root"], task: "Shrink an image by 70% with zero shell tools.", hours: 3 },
    { title: "Kubernetes workloads & ingress", topics: ["Deployments", "Readiness probes", "TLS"], task: "Deploy app + worker with rolling zero-downtime probes.", hours: 4 },
    { title: "Terraform infrastructure as code", topics: ["Modules", "Remote state", "IAM least-priv"], task: "Provision a private VPC, RDS, and container service.", hours: 4 },
    { title: "Private networking & tunnels", topics: ["PrivateLink", "mTLS", "Bastions"], task: "Connect a cloud app safely to an on-prem data source.", hours: 3 },
    { title: "Air-gapped & Helm packaging", topics: ["Helm values", "Offline registries", "SBOM"], task: "Bundle an offline-installable Helm release.", hours: 3 },
    { title: "Automated release pipelines", topics: ["GitHub Actions", "OIDC auth", "Canaries"], task: "Ship staging-to-prod promotion with automated smoke tests.", hours: 3 },
  ],
};
