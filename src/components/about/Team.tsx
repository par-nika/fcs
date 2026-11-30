import type { TeamContent } from "@/content/pages";
import {
  BinderClip,
  Button,
  Kicker,
  PaperCard,
  PhotoPlaceholder,
  Section,
  SectionHeading,
} from "@/components/ui";

/** "Meet the team": clipped portrait cards on an off-white band. */
export default function Team({ content }: { content: TeamContent }) {
  return (
    <Section id="people" tone="off-white" rule>
      <SectionHeading
        kicker={content.kicker}
        title={content.title}
        action={
          <Button href={content.link.href} variant="text">
            {content.link.label}
          </Button>
        }
      />

      <ul className="mt-14 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {content.people.map((person) => (
          <li key={person.no}>
            <PaperCard as="article" padding="print" className="h-full">
              <BinderClip />
              <PhotoPlaceholder ratio="4/5" label="Portrait" />
              <Kicker className="mt-4.5 text-[11px]">
                Nº {person.no} · {person.city}
              </Kicker>
              <h3 className="mt-2 font-heading text-[27px] font-bold uppercase leading-tight text-navy">
                {person.name}
              </h3>
              <p className="mt-1.5 text-sm text-muted">{person.role}</p>
            </PaperCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
