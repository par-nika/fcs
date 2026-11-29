import { pages } from "@/content/pages";
import PublicPage from "@/components/PublicPage";
import ComingSoon from "@/components/ComingSoon";
import { Section } from "@/components/ui";

export default function ContactPage() {
  const { header, placeholder } = pages.contact;

  return (
    <PublicPage title={header.title} description={header.description}>
      <Section>
        <ComingSoon>{placeholder}</ComingSoon>
      </Section>
    </PublicPage>
  );
}
