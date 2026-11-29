import SignOutButton from "@/components/SignOutButton";

const portalLinks = [
    { label: "Dashboard", href: "/portal/dashboard" },
    { label: "My profile", href: "/portal/profile" },
    { label: "My chapter", href: "/portal/chapter" },
    { label: "Meetings", href: "/portal/meetings" },
    { label: "Resources", href: "/portal/resources" },
    { label: "Learning track", href: "/portal/learning" },
    { label: "Project track", href: "/portal/projects" },
    { label: "Administration", href: "/portal/admin" },
  ];
  
  export default function PortalSidebar() {
    return (
      <aside className="w-full shrink-0 border-b border-[#171352]/15 bg-[#f8f7f2] p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <a
          href="/portal/dashboard"
          className="text-xl font-bold text-[#171352]"
        >
          FCS <span className="font-normal text-[#242424]/60">Portal</span>
        </a>
  
        <nav className="mt-6 flex gap-2 overflow-x-auto md:flex-col">
          {portalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 rounded px-3 py-2 text-sm text-[#242424]/75 hover:bg-[#171352]/10 hover:text-[#171352]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-4 border-t border-[#171352]/15 pt-4 md:mt-6">
          <SignOutButton className="rounded px-3 py-2 text-sm text-[#242424]/75 hover:bg-[#171352]/10 hover:text-[#171352]" />
        </div>
      </aside>
    );
  }