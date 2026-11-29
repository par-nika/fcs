"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavLink } from "@/content/site";
import { Button } from "@/components/ui";

type MobileMenuProps = {
  links: NavLink[];
  join: NavLink;
  portal: NavLink;
};

/**
 * The menu button and drop-down panel shown below the `xl` breakpoint.
 * This is the only part of the header that needs JavaScript (to open
 * and close), so it is a small client component on its own.
 */
export default function MobileMenu({ links, join, portal }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Escape closes the menu while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-11 items-center justify-center border border-navy text-navy hover:border-blue hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {/* Positioned against the <header>, the nearest `relative` parent. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 border-b border-navy/20 bg-paper shadow-paper"
      >
        <nav
          aria-label="Main menu"
          className="mx-auto w-full max-w-site px-5 pt-2 pb-8 sm:px-10"
        >
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b border-navy/12">
                <Link
                  href={link.href}
                  onClick={close}
                  className="block py-3.5 font-heading text-2xl font-semibold uppercase text-navy hover:text-blue"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href={join.href} onClick={close}>
              {join.label}
            </Button>
            <Button href={portal.href} variant="secondary" onClick={close}>
              {portal.label}
            </Button>
          </div>
        </nav>
      </div>
    </div>
  );
}
