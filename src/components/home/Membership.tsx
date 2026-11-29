import type { MembershipContent } from "@/content/home";
import { Button, Logo, PaperCard, Section } from "@/components/ui";

/** Closing note: a typed letter pinned to the wall, with Register / Sign in. */
export default function Membership({ content }: { content: MembershipContent }) {
  return (
    <Section
      id="join"
      tone="wall"
      spacing="none"
      innerClassName="flex justify-center pt-24 pb-28 md:pt-30 md:pb-32"
    >
      <PaperCard
        variant="note"
        tilt="left"
        padding="none"
        className="w-full max-w-[560px] px-6 pt-16 pb-11 text-center sm:px-13"
      >
        {/* Black clip holding the note to the wall. */}
        <div
          aria-hidden="true"
          className="absolute -top-5.5 left-1/2 h-[70px] w-11 -translate-x-1/2 bg-[#141414]"
        />

        <div className="mb-6.5 flex justify-center">
          <Logo variant="monogram" height={56} />
        </div>

        <h2 className="font-typewriter text-[22px] leading-[1.55] font-normal uppercase tracking-[0.08em] text-ink sm:text-[28px]">
          {content.title}
        </h2>
        <p className="mx-auto mt-5.5 max-w-[400px] leading-relaxed text-muted">
          {content.body}
        </p>

        <div className="mt-7.5 flex flex-wrap justify-center gap-3">
          <Button href={content.primary.href}>{content.primary.label}</Button>
          <Button href={content.secondary.href} variant="secondary">
            {content.secondary.label}
          </Button>
        </div>

        <p className="mt-10 text-left font-typewriter text-sm leading-relaxed uppercase tracking-[0.06em] text-[#3a3a3a]">
          {content.signoff.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </PaperCard>
    </Section>
  );
}
