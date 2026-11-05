export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4efea] text-[#242424]">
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

      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#1800ad]">
          Forward Consulting Society
        </p>

        <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-[#171352] md:text-7xl">
          Ideas into impact.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-[#242424]/75">
          A student-led community exploring consulting, collaboration, and
          meaningful projects across Lisbon, Paris, and Berlin.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#about"
            className="inline-flex items-center bg-[#171352] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1800ad]"
          >
            Discover FCS
          </a>

          <a
            href="#chapters"
            className="inline-flex items-center border border-[#171352]/30 px-6 py-3 text-sm font-semibold text-[#171352] hover:border-[#1800ad]"
          >
            Explore chapters
          </a>
        </div>
      </section>

      <section
        id="about"
        className="border-t border-[#171352]/15 bg-[#f8f7f2]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold text-[#171352]">
            A place to learn by doing
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#242424]/75">
            FCS brings students together to develop ideas, build skills, and
            work collaboratively. This website will be the public home for
            the society and its chapters.
          </p>
        </div>
      </section>

      <section id="chapters" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold text-[#171352]">Our chapters</h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {["Lisbon", "Paris", "Berlin"].map((chapter) => (
            <article
              key={chapter}
              className="border border-[#171352]/15 bg-[#f8f7f2] p-6"
            >
              <h3 className="text-lg font-semibold text-[#171352]">
                {chapter}
              </h3>
              <p className="mt-2 text-sm text-[#242424]/70">
                Chapter information coming soon.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="projects"
        className="border-t border-[#171352]/15 bg-[#f8f7f2]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold text-[#171352]">
            Projects &amp; impact
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#242424]/75">
            A space to share the work, ideas, and outcomes created by our
            community.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#171352]/15">
        <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-[#242424]/60">
          Forward Consulting Society
        </div>
      </footer>
    </main>
  );
}