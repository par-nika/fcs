import Link from "next/link";
import { site } from "@/content/site";
import { Button, Logo } from "@/components/ui";
import MobileMenu from "./MobileMenu";

/**
 * Public site header: navy utility bar, then logo + links + "Join FCS".
 * Below `xl` (1280px) the links move into <MobileMenu>.
 */
export default function SiteHeader() {
  return (
    <header className="relative z-30">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-off-white focus:px-4 focus:py-2 focus:font-bold focus:text-navy"
      >
        Skip to content
      </a>

      {/* Utility bar */}
      <div className="bg-navy text-off-white">
        <div className="mx-auto flex w-full max-w-site flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2.5 sm:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-off-white/80">
            {site.utilityLine}
          </p>
          <Link
            href={site.portal.href}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-off-white hover:underline"
          >
            {site.portal.label}
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-navy/20 bg-paper">
        <div className="mx-auto flex w-full max-w-site items-center justify-between gap-6 px-5 py-4 sm:px-10">
          <Link href="/" className="shrink-0">
            {/* Two sizes so the lockup fits a 375px screen. */}
            <span className="block sm:hidden">
              <Logo variant="lockup" height={36} priority />
            </span>
            <span className="hidden sm:block">
              <Logo variant="lockup" height={48} priority />
            </span>
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-7 text-sm font-bold tracking-[0.02em]">
              {site.nav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink hover:text-blue">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Button href={site.join.href} className="text-sm tracking-[0.04em]">
                {site.join.label}
              </Button>
            </span>
            <MobileMenu links={site.nav} join={site.join} portal={site.portal} />
          </div>
        </div>
      </div>
    </header>
  );
}
