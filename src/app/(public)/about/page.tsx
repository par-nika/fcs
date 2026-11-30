import { pages } from "@/content/pages";
import PublicPage from "@/components/PublicPage";
import Team from "@/components/about/Team";
import { Section } from "@/components/ui";

export default function AboutPage() {
  const { header, mission, team } = pages.about;

  return (
    <PublicPage title={header.title} description={header.description}>
      <Section innerClassName="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
        <h2 className="font-heading text-[clamp(2.25rem,4vw,3.25rem)] font-bold uppercase leading-[0.96] text-navy">
          {mission.title}
        </h2>
        <div className="border-y border-navy py-7">
          <p className="text-lg leading-relaxed text-muted">{mission.body}</p>
        </div>
      </Section>

      {/* id="people": the homepage's "Meet the people" button links here. */}
      <Team content={team} />
    </PublicPage>
  );
}
