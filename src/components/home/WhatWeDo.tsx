import type { WhatWeDoContent } from "@/content/home";
import { Section, SectionHeading } from "@/components/ui";

/** Heading on the left, three numbered tracks between hairline rules on the right. */
export default function WhatWeDo({ content }: { content: WhatWeDoContent }) {
  return (
    <Section
      id="about"
      innerClassName="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16"
    >
      <SectionHeading kicker={content.kicker} title={content.title} />

      <ol className="border-b border-navy">
        {content.items.map((item) => (
          <li
            key={item.no}
            className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-t border-navy py-6 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-5 sm:py-7"
          >
            <span className="pt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-blue">
              {item.no}
            </span>
            <div>
              <h3 className="font-heading text-[clamp(1.5rem,2.6vw,1.875rem)] font-semibold uppercase leading-tight text-navy">
                {item.title}
              </h3>
              <p className="mt-2.5 leading-relaxed text-muted">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
