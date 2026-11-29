import type { ReactNode } from "react";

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
    <div className="mx-auto max-w-6xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1800ad]">
        Member portal
      </p>

      <h1 className="mt-3 text-4xl font-bold text-[#171352]">{title}</h1>

      <p className="mt-4 max-w-2xl leading-7 text-[#242424]/75">
        {description}
      </p>

      <section className="mt-10">{children}</section>
    </div>
  );
}
