import { pages } from "@/content/pages";
import PublicPage from "@/components/PublicPage";
import ComingSoon from "@/components/ComingSoon";
import { Section } from "@/components/ui";

export default function NewsPage() {
  const { header, placeholder } = pages.news;

  return (
    <PublicPage title={header.title} description={header.description}>
      <Section>
        <ComingSoon>{placeholder}</ComingSoon>
      </Section>
    </PublicPage>
  );
}
