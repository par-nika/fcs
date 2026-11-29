import Link from "next/link";
import { site } from "@/content/site";
import { Logo, Section } from "@/components/ui";

/** Public site footer: logo, link columns, copyright line. */
export default function SiteFooter() {
  const { columns, copyright } = site.footer;

  return (
    <Section
      as="footer"
      tone="navy"
      spacing="none"
      innerClassName="pt-16 pb-10 md:pt-18"
    >
      <div className="flex flex-wrap justify-between gap-12">
        <div>
          <span className="block sm:hidden">
            <Logo variant="lockup" color="white" height={44} />
          </span>
          <span className="hidden sm:block">
            <Logo variant="lockup" color="white" height={64} />
          </span>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:flex sm:gap-16">
          {columns.map((column) => (
            <div key={column.heading}>
              <h2 className="mb-4 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-off-white/70">
                {column.heading}
              </h2>
              <ul className="flex flex-col gap-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <Link href={link.href} className="text-off-white hover:underline">
                        {link.label}
                      </Link>
                    ) : (
                      <span className="text-off-white/80">{link.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-16 border-t border-off-white/25 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-off-white/70">
        {copyright}
      </p>
    </Section>
  );
}
