"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui";

type PortalNavProps = {
  links: { label: string; href: string }[];
};

/**
 * The sidebar's link list. It's a client component only because it
 * needs the current URL (usePathname) to highlight the active link.
 * Which links appear is decided on the server by PortalSidebar.
 */
export default function PortalNav({ links }: PortalNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Portal">
      <ul className="-mx-5 flex gap-1 overflow-x-auto px-5 md:mx-0 md:flex-col md:gap-0.5 md:overflow-visible md:px-0">
        {links.map((link) => {
          // /portal/meetings/123 still highlights "Meetings".
          const active =
            pathname === link.href || pathname.startsWith(`${link.href}/`);

          return (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block whitespace-nowrap border-b-2 px-3 py-2.5 text-[15px] transition-colors md:border-b-0 md:border-l-2",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-off-white",
                  active
                    ? "border-off-white bg-white/10 font-bold text-white"
                    : "border-transparent text-[#d9d6ee] hover:bg-white/5 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
