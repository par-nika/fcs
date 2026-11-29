import type { ReactNode } from "react";
import { Kicker, Section } from "@/components/ui";

type PublicPageProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

/**
 * Simple title + intro wrapper for the inner public pages (About,
 * Chapters, …) until each one gets its own design. The header, footer
 * and <main> come from src/app/(public)/layout.tsx.
 */
export default function PublicPage({
  title,
  description,
  children,
}: PublicPageProps) {
  return (
    <Section>
      <Kicker className="mb-4">{"Forward's Consulting Society"}</Kicker>

      <h1 className="font-heading text-[clamp(2.5rem,5vw,3.75rem)] font-bold uppercase leading-[0.96] text-navy">
        {title}
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/75">
        {description}
      </p>

      <div className="mt-12">{children}</div>
    </Section>
  );
}
