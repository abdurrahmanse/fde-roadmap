"use client";

import { Accordion } from "radix-ui";
import { ChevronDown } from "lucide-react";

const faqs = [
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

export function FdeFaq() {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className="glass divide-y divide-line overflow-hidden rounded-2xl"
    >
      {faqs.map((f) => (
        <Accordion.Item key={f.q} value={f.q}>
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-ink transition-colors hover:bg-pill-bg sm:px-6 sm:text-base">
              <span>{f.q}</span>
              <ChevronDown
                size={16}
                className="shrink-0 text-subtle transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-accent-text"
                aria-hidden
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">
            {f.a}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
