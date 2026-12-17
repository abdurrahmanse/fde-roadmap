import { fdePageCopy } from "../data/content";
import { FdeFaq } from "./fde-faq";

export function FdeFaqSection() {
  return (
    <div className="space-y-5">
      <div className="text-center">
        <p className="font-mono text-xs tracking-widest text-accent-text uppercase">
          {fdePageCopy.faqSection.eyebrow}
        </p>
        <h2 className="t-heading text-metallic mt-2">{fdePageCopy.faqSection.title}</h2>
      </div>
      <FdeFaq />
    </div>
  );
}
