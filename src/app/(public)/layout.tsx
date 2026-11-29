import type { ReactNode } from "react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

/**
 * Shared shell for the public pages. The "(public)" folder is a route
 * group: the brackets keep it out of the URL, so /about is still /about.
 * Login, signup and the portal sit outside this group and keep their
 * own layouts.
 */
export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
