import type { ReactNode } from "react";
import { site } from "@/content/site";
import { Kicker, Section } from "@/components/ui";

type PublicPageProps = {
  title: string;
  description: string;
  /** Small label above the title. Defaults to the society's name. */
  kicker?: string;
  /** The page body: one or more <Section>s. */
  children?: ReactNode;
};

/**
 * Editorial page header for the inner public pages: kicker, large
 * condensed title and intro, closed by a hairline navy rule. The page's
 * own <Section>s follow it. Header, <main> and footer come from
 * src/app/(public)/layout.tsx.
 */
export default function PublicPage({
  title,
  description,
  kicker = site.name,
  children,
}: PublicPageProps) {
  return (
    <>
      <Section spacing="none" innerClassName="pt-16 md:pt-24">
        <div className="grid gap-8 border-b border-navy pb-12 md:pb-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <Kicker rule className="mb-6">
              {kicker}
            </Kicker>
            <h1 className="font-heading text-[clamp(3rem,8vw,6.5rem)] font-extrabold uppercase leading-[0.9] text-balance text-navy">
              {title}
            </h1>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-muted lg:pb-2">
            {description}
          </p>
        </div>
      </Section>

      {children}
    </>
  );
}
