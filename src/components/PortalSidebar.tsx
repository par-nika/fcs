import Link from "next/link";
import SignOutButton from "@/components/SignOutButton";
import PortalNav from "@/components/PortalNav";
import { Logo } from "@/components/ui";

const portalLinks = [
  { label: "Dashboard", href: "/portal/dashboard" },
  { label: "My profile", href: "/portal/profile" },
  { label: "My chapter", href: "/portal/chapter" },
  { label: "Meetings", href: "/portal/meetings" },
  { label: "Resources", href: "/portal/resources" },
  { label: "Learning track", href: "/portal/learning" },
  { label: "Project track", href: "/portal/projects" },
];

const adminLink = { label: "Administration", href: "/portal/admin" };

type PortalSidebarProps = {
  // Hiding the link is only a convenience. The admin page and its actions
  // check admin rights themselves.
  showAdmin: boolean;
  /** Shown above "Sign out" so members can see which account they're using. */
  email?: string;
};

export default function PortalSidebar({ showAdmin, email }: PortalSidebarProps) {
  const links = showAdmin ? [...portalLinks, adminLink] : portalLinks;

  return (
    <aside className="flex w-full shrink-0 flex-col gap-6 bg-navy px-5 py-5 text-off-white md:sticky md:top-0 md:h-screen md:w-64 md:gap-7 md:overflow-y-auto md:px-4.5 md:py-7">
      <Link
        href="/portal/dashboard"
        className="flex items-center gap-3 px-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-off-white"
      >
        <Logo variant="monogram" color="white" height={40} />
        <span className="flex flex-col leading-tight">
          <span className="font-heading text-lg font-bold uppercase tracking-[0.06em] text-off-white">
            FCS
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#b7b3dc]">
            Member portal
          </span>
        </span>
      </Link>

      <PortalNav links={links} />

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-off-white/20 px-2 pt-4 md:mt-auto md:flex-col md:items-start md:pt-5">
        {email && (
          <p className="min-w-0 max-w-full">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#b7b3dc]">
              Signed in as
            </span>
            <span className="mt-1 block truncate text-sm font-bold text-off-white">
              {email}
            </span>
          </p>
        )}
        <SignOutButton className="inline-flex min-h-11 items-center border border-off-white/50 px-4 text-[13px] font-bold text-off-white transition-colors hover:border-off-white hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-off-white" />
      </div>
    </aside>
  );
}
