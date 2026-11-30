import type { ReactNode } from "react";
import { Kicker } from "@/components/ui";

type PortalSectionProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

// Page heading and content area for portal pages. The portal layout already
// provides the page's <main> element and outer padding.
export default function PortalSection({
  title,
  description,
  children,
}: PortalSectionProps) {
  return (
    <div className="mx-auto max-w-[1120px]">
      <Kicker>Member portal</Kicker>

      <h1 className="mt-3 font-heading text-[clamp(2.75rem,5vw,4rem)] font-extrabold uppercase leading-[0.95] text-navy">
        {title}
      </h1>

      <p className="mt-4 max-w-2xl leading-relaxed text-muted">{description}</p>

      <section className="mt-10 border-t border-navy pt-10">{children}</section>
    </div>
  );
}
