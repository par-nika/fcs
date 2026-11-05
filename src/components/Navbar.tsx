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

          <div className="flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-[#1800ad]">
              About
            </a>
            <a href="#chapters" className="hover:text-[#1800ad]">
              Chapters
            </a>
            <a href="#projects" className="hover:text-[#1800ad]">
              Projects
            </a>
          </div>
        </nav>
      </header>
    );
  }