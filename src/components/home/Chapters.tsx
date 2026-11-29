import Link from "next/link";
import type { ChaptersContent } from "@/content/home";
import { Section, SectionHeading } from "@/components/ui";

/** Concrete band with one tall card per chapter city. */
export default function Chapters({ content }: { content: ChaptersContent }) {
  return (
    <Section id="chapters" tone="concrete">
      <SectionHeading
        kicker={content.kicker}
        title={content.title}
        tone="dark"
        size="large"
      />

      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {content.chapters.map((chapter) => (
          <li key={chapter.name}>
            <Link
              href={chapter.href}
              className="group block bg-[#1d1c1b] text-off-white shadow-print focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-off-white"
            >
              {/* Stand-in for the city photo. */}
              <div className="flex aspect-[3/4] flex-col justify-between bg-[repeating-linear-gradient(135deg,#575450_0_2px,#4d4a46_2px_12px)] p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/90"
                >
                  [City photo — {chapter.name}]
                </span>
                <h3 className="font-heading text-[clamp(3.5rem,6vw,4.75rem)] font-extrabold uppercase leading-[0.85]">
                  {chapter.name}
                </h3>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-4.5 sm:px-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/80">
                  Chapter lead — {chapter.lead}
                </span>
                <span className="shrink-0 text-sm font-bold group-hover:underline">
                  Visit <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
