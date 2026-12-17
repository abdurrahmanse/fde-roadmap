"use client";

import { Accordion } from "radix-ui";
import { ChevronDown } from "lucide-react";
import { fdeFaqs } from "../data/faqs";

export function FdeFaq() {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className="glass divide-y divide-line overflow-hidden rounded-2xl"
    >
      {fdeFaqs.map((f, index) => (
        <Accordion.Item
          key={f.q}
          value={f.q}
          className="transition-colors data-[state=open]:bg-pill-bg/60"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-ink transition-colors hover:bg-pill-bg sm:px-6 sm:text-base">
              <span className="flex items-center gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-line bg-pill-bg font-mono text-[11px] text-accent-text transition-colors group-data-[state=open]:border-sky-400/50 group-data-[state=open]:bg-accent-soft">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{f.q}</span>
              </span>
              <ChevronDown
                size={16}
                className="shrink-0 text-subtle transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-accent-text"
                aria-hidden
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="px-5 pb-5 pl-15 text-sm leading-relaxed text-muted sm:px-6 sm:pl-16">
            {f.a}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
