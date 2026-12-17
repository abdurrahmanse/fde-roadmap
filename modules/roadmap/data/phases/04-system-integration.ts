import type { PhaseDraft } from "../../types";

export const systemIntegration: PhaseDraft = {
  slug: "system-integration",
  title: "APIs, SSO & Integrations",
  shortTitle: "APIs",
  tagline: "Wire into legacy ERPs, CRMs, identity providers & webhooks.",
  summary: "OAuth2/SAML SSO, resilient webhooks, rate limits, idempotency keys, and legacy APIs.",
  icon: "webhook",
  accent: "indigo",
  level: "Mid",
  years: "Yr 2–2.5",
  skills: ["OAuth2 / SAML", "Webhooks", "Idempotency", "REST / GraphQL", "Queues"],
  outcomes: [
    "Integrate customer SSO (OIDC / SAML) cleanly",
    "Build webhook & sync workers that never drop events",
    "Handle flaky legacy SOAP/REST APIs with backoff & DLQs",
  ],
  prerequisites: ["rapid-prototyping", "enterprise-data"],
  project: {
    title: "Resilient Bi-Directional Sync Engine",
    description: "Sync an external CRM/ERP with webhook verification, retries, and dead-letter recovery.",
    deliverables: ["HMAC webhooks", "Idempotent queue", "Admin replay UI"],
  },
  resources: [
    { title: "OAuth 2.0 Simplified", url: "https://www.oauth.com", kind: "book", free: true },
    { title: "Stripe — Designing Robust Webhooks", url: "https://docs.stripe.com/webhooks", kind: "docs", free: true },
    { title: "WorkOS SSO & Directory Sync Docs", url: "https://workos.com/docs", kind: "docs", free: true },
  ],
  days: [
    { title: "OAuth2, OIDC & SAML SSO", topics: ["PKCE", "SCIM sync", "Enterprise RBAC"], task: "Wire role-mapped enterprise SSO login.", hours: 4 },
    { title: "Webhook security & retries", topics: ["HMAC signatures", "Replay protection", "Queues"], task: "Verify signed webhooks and enqueue async jobs.", hours: 3 },
    { title: "Idempotency & exactly-once", topics: ["Idempotency keys", "Outbox pattern", "Locks"], task: "Prevent duplicate writes under network retries.", hours: 4 },
    { title: "Rate limits & circuit breakers", topics: ["Token bucket", "Jitter backoff", "429 handling"], task: "Build an adaptive client respecting API quotas.", hours: 3 },
    { title: "Legacy & messy API adapters", topics: ["Pagination", "XML/SOAP", "Contract tests"], task: "Wrap an inconsistent legacy API behind typed adapters.", hours: 3 },
    { title: "Dead-letter queues & replay", topics: ["DLQ", "Alerting", "Operator tooling"], task: "Ship a replay dashboard for failed sync events.", hours: 3 },
  ],
};
