export interface FdeFaqItem {
  q: string;
  a: string;
}

export const fdeFaqs: FdeFaqItem[] = [
  {
    q: "Why focus on frontend to become an FDE?",
    a: "The interface is where customers feel the product. Fast, polished, accessible UI built around a real customer workflow is often the highest-leverage thing an FDE ships.",
  },
  {
    q: "How much backend knowledge do I need?",
    a: "Enough to integrate cleanly: HTTP APIs, authentication, data modeling, server actions, and production deployments. Phases 5, 7, and 9 cover those foundations.",
  },
  {
    q: "How does AI fit into the role?",
    a: "Modern FDEs frequently wire LLMs into customer workflows. Phase 10 covers streaming interfaces, tool calling, guardrails, and evaluation.",
  },
  {
    q: "How long does the 60-day roadmap realistically take?",
    a: "Each day averages 3 hours of focused practice (189 hours total). Full-time learners finish in ~2 months; part-time learners typically pace it over 4–6 months.",
  },
];
