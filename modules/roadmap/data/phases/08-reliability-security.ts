import type { PhaseDraft } from "../../types";

export const reliabilitySecurity: PhaseDraft = {
  slug: "reliability-security",
  title: "Security & Production SRE",
  shortTitle: "SRE",
  tagline: "Run customer-critical workloads with SLAs and zero panic.",
  summary: "OpenTelemetry tracing, SOC2/PII compliance, incident response, and resilient rollouts.",
  icon: "shield-check",
  accent: "grass",
  level: "Senior",
  years: "Yr 4.5–5",
  skills: ["OpenTelemetry", "SOC2 / PII", "Incident Triage", "Load Testing", "SLOs & Alerts"],
  outcomes: [
    "Trace requests across UI, queues, LLMs, and DBs in seconds",
    "Pass enterprise InfoSec & PII security reviews",
    "Lead calm incident resolution and blameless postmortems",
  ],
  prerequisites: ["cloud-deployment"],
  project: {
    title: "Production Observability & Compliance Pack",
    description: "Instrument full OpenTelemetry tracing, PII redaction, load tests, and SLO alerts.",
    deliverables: ["OTel traces + logs", "PII scrubber", "k6 load report"],
  },
  resources: [
    { title: "Google SRE Book", url: "https://sre.google/sre-book/table-of-contents/", kind: "book", free: true },
    { title: "OpenTelemetry Docs", url: "https://opentelemetry.io/docs/", kind: "docs", free: true },
    { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", kind: "docs", free: true },
  ],
  days: [
    { title: "Distributed tracing & logs", topics: ["OpenTelemetry", "Correlation IDs", "Spans"], task: "Trace a request from browser click through queue to DB.", hours: 3 },
    { title: "SLIs, SLOs & actionable alerts", topics: ["Error budgets", "p95/p99", "Runbooks"], task: "Replace noisy alerts with 3 burn-rate SLO monitors.", hours: 3 },
    { title: "Enterprise InfoSec & PII", topics: ["Log redaction", "Encryption", "Audit logs"], task: "Strip all PII from logs and pass an OWASP scan.", hours: 4 },
    { title: "Load testing & bottlenecks", topics: ["k6", "Connection pools", "Backpressure"], task: "Run 10x peak load and eliminate pool exhaustion.", hours: 4 },
    { title: "Chaos & graceful degradation", topics: ["Fallbacks", "Timeouts", "Read-only mode"], task: "Keep core UX alive when downstream dependencies fail.", hours: 3 },
    { title: "Incident command & postmortems", topics: ["Mitigation first", "Comms", "Action items"], task: "Simulate an outage drill and write a crisp RCA.", hours: 3 },
  ],
};
