import Link from "next/link";

const navLinks = [
    { label: "About", href: "/about" },
    { label: "Chapters", href: "/chapters" },
    { label: "Projects", href: "/projects" },
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ];

  export default function Navbar() {
    return (
      <header className="border-b border-[#171352]/15">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-[#171352]"
          >
            FCS
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-sm sm:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-[#1800ad]"
              >
                {link.label}
              </Link>
            ))}

            {/* /portal sends signed-out visitors to login and members into the portal. */}
            <Link
              href="/portal"
              className="rounded border border-[#171352]/30 px-3 py-1.5 font-semibold text-[#171352] hover:border-[#1800ad] hover:text-[#1800ad]"
            >
              Member portal
            </Link>
          </div>
        </nav>
      </header>
    );
  }