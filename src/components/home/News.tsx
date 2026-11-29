import Link from "next/link";
import type { NewsContent } from "@/content/home";
import { Section, SectionHeading } from "@/components/ui";

/** "News & updates": a ruled list of headlines, like a journal index. */
export default function News({ content }: { content: NewsContent }) {
  return (
    <Section id="news" tone="off-white" rule>
      <SectionHeading kicker={content.kicker} title={content.title} />

      <ul className="mt-12 border-b border-navy">
        {content.items.map((item, index) => (
          <li key={index} className="border-t border-navy">
            <Link
              href={item.href}
              className="group grid gap-2 py-6 sm:grid-cols-[8rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6 sm:py-7"
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {item.date}
              </span>
              <span className="font-heading text-[clamp(1.5rem,3vw,2rem)] font-semibold uppercase leading-tight text-navy group-hover:text-blue">
                {item.title}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                {item.tag} <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
