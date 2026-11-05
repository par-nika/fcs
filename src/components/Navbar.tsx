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
          <a
            href="/"
            className="text-xl font-bold tracking-tight text-[#171352]"
          >
            FCS
          </a>

          <div className="flex flex-wrap items-center gap-4 text-sm sm:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#1800ad]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>
    );
  }