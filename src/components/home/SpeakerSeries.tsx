import type { SpeakerSeriesContent } from "@/content/home";
import {
  Button,
  Kicker,
  PhotoPlaceholder,
  Section,
  SectionHeading,
} from "@/components/ui";

/** Professional Consulting Insights: one ring-binder sheet per episode. */
export default function SpeakerSeries({
  content,
}: {
  content: SpeakerSeriesContent;
}) {
  return (
    <Section id="insights">
      <SectionHeading
        kicker={content.kicker}
        title={content.title}
        action={
          content.link && (
            <Button href={content.link.href} variant="text">
              {content.link.label}
            </Button>
          )
        }
      >
        <p>{content.intro}</p>
      </SectionHeading>

      <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {content.episodes.map((episode) => (
          <li key={episode.no}>
            <article className="relative h-full bg-[#fbfaf6] py-7 pr-6 pl-13 shadow-paper">
              {/* Binder holes down the left edge. */}
              <div
                aria-hidden="true"
                className="absolute top-7 bottom-7 left-4 flex flex-col justify-between"
              >
                {[0, 1, 2, 3].map((hole) => (
                  <span key={hole} className="size-3 rounded-full bg-[#1b1b1b]" />
                ))}
              </div>

              <Kicker tone="ink" rule className="text-[11px]">
                Introducing Vol. {content.volume} · Ep. {episode.no}
              </Kicker>
              <h3 className="mt-5 font-heading text-[30px] font-bold uppercase leading-tight text-navy underline decoration-1 underline-offset-[6px]">
                {episode.speaker}
              </h3>
              <div className="mt-5 border border-dashed border-[#6c6760] p-1.5">
                <PhotoPlaceholder ratio="1/1" label="Speaker portrait" />
              </div>
              <p className="mt-5 text-right font-mono text-xs leading-relaxed uppercase tracking-[0.14em] text-ink">
                {episode.date}
                <br />
                {episode.role}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
