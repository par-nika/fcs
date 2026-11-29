import type { ChaptersContent } from "@/content/home";
import ChapterCard from "@/components/ChapterCard";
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
            <ChapterCard
              name={chapter.name}
              detail={`Chapter lead — ${chapter.lead}`}
              href={chapter.href}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
