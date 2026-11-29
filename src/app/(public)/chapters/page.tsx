import { pages } from "@/content/pages";
import PublicPage from "@/components/PublicPage";
import ChapterCard from "@/components/ChapterCard";
import { Section } from "@/components/ui";

export default function ChaptersPage() {
  const { header, chapters } = pages.chapters;

  return (
    <PublicPage title={header.title} description={header.description}>
      <Section tone="concrete">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter) => (
            <li key={chapter.name}>
              <ChapterCard name={chapter.name} detail={chapter.detail} />
            </li>
          ))}
        </ul>
      </Section>
    </PublicPage>
  );
}
