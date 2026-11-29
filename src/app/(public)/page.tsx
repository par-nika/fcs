import { home } from "@/content/home";
import Hero from "@/components/home/Hero";
import WhatWeDo from "@/components/home/WhatWeDo";
import Team from "@/components/home/Team";
import Chapters from "@/components/home/Chapters";
import SpeakerSeries from "@/components/home/SpeakerSeries";
import News from "@/components/home/News";
import Membership from "@/components/home/Membership";

/**
 * Homepage. Each section is its own component; all text lives in
 * src/content/home.ts. Header and footer come from (public)/layout.tsx.
 */
export default function HomePage() {
  return (
    <>
      <Hero content={home.hero} />
      <WhatWeDo content={home.whatWeDo} />
      <Team content={home.team} />
      <Chapters content={home.chapters} />
      <SpeakerSeries content={home.speakerSeries} />
      <News content={home.news} />
      <Membership content={home.membership} />
    </>
  );
}
