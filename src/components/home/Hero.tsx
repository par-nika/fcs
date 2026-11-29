import type { HeroContent } from "@/content/home";
import {
  BinderClip,
  Button,
  Kicker,
  Logo,
  PhotoPlaceholder,
  Section,
  Tape,
} from "@/components/ui";

/** Leather-ground opening: headline and two buttons beside a pinned photo print. */
export default function Hero({ content }: { content: HeroContent }) {
  return (
    <Section
      tone="leather"
      spacing="none"
      className="overflow-hidden"
      innerClassName="grid items-center gap-14 pt-14 pb-20 md:pt-24 md:pb-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16"
    >
      <div>
        <Kicker tone="light" rule className="mb-7">
          {content.kicker}
        </Kicker>
        <h1 className="font-heading text-[clamp(2.75rem,6vw,5.375rem)] font-extrabold uppercase leading-[0.92] text-off-white">
          {content.title}
        </h1>
        <p className="mt-8 max-w-[520px] text-lg leading-relaxed text-paper/90">
          {content.intro}
        </p>
        <div className="mt-10 flex flex-wrap gap-3.5">
          <Button href={content.primary.href} surface="dark">
            {content.primary.label}
          </Button>
          <Button href={content.secondary.href} variant="secondary" surface="dark">
            {content.secondary.label}
          </Button>
        </div>
      </div>

      {/* Photo prints */}
      <div className="relative px-1 pt-8 pb-6 sm:px-3 sm:pb-10">
        {/* Back print, purely decorative. */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-[46%] rotate-[5deg] bg-[#ece7df] px-2.5 pt-2.5 pb-8 shadow-print"
        >
          <div className="aspect-[4/5] bg-[repeating-linear-gradient(135deg,#8d867e_0_2px,#827b73_2px_12px)]" />
        </div>

        <figure className="relative w-[92%] -rotate-[1.6deg] bg-off-white px-3.5 pt-3.5 pb-10 shadow-print sm:w-[88%] sm:pb-12">
          <Tape size="md" />

          {/* Navy monogram tile, clipped onto the print. */}
          <div
            aria-hidden="true"
            className="absolute -top-7 right-5 z-10 flex size-16 rotate-[4deg] items-center justify-center bg-navy p-2.5 shadow-print sm:right-8 sm:size-[92px] sm:p-3"
          >
            <Logo variant="monogram" color="white" height={49} />
            <BinderClip placement="top-left" />
          </div>

          <PhotoPlaceholder ratio="4/3" tone="dark" label={content.photoLabel} />
          <figcaption className="mx-1 mt-4 font-typewriter text-[15px] text-[#2b2b2b]">
            {content.photoCaption}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
