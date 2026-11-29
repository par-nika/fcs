import Link from "next/link";
import SignOutButton from "@/components/SignOutButton";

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
};

export default function PortalSidebar({ showAdmin }: PortalSidebarProps) {
  const links = showAdmin ? [...portalLinks, adminLink] : portalLinks;

  return (
    <aside className="w-full shrink-0 border-b border-[#171352]/15 bg-[#f8f7f2] p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <Link
        href="/portal/dashboard"
        className="text-xl font-bold text-[#171352]"
      >
        FCS <span className="font-normal text-[#242424]/60">Portal</span>
      </Link>

      <nav className="mt-6 flex gap-2 overflow-x-auto md:flex-col">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="shrink-0 rounded px-3 py-2 text-sm text-[#242424]/75 hover:bg-[#171352]/10 hover:text-[#171352]"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="mt-4 border-t border-[#171352]/15 pt-4 md:mt-6">
        <SignOutButton className="rounded px-3 py-2 text-sm text-[#242424]/75 hover:bg-[#171352]/10 hover:text-[#171352]" />
      </div>
    </aside>
  );
}
