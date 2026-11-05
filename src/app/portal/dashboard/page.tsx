const dashboardItems = [
    {
      title: "Meetings",
      description: "View upcoming meetings and meeting notes.",
      href: "/portal/meetings",
    },
    {
      title: "Learning track",
      description: "Explore workshops, cases, and learning resources.",
      href: "/portal/learning",
    },
    {
      title: "Project track",
      description: "Review project briefs, tasks, and deliverables.",
      href: "/portal/projects",
    },
  ];

  export default function DashboardPage() {
    return (
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1800ad]">
          Member portal
        </p>

        <h1 className="mt-3 text-4xl font-bold text-[#171352]">
          Dashboard
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-[#242424]/75">
          Your starting point for chapter activity, meetings, learning, and
          project work.
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-[#171352]">
            Your workspace
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dashboardItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border border-[#171352]/15 bg-[#f8f7f2] p-6 transition-colors hover:border-[#1800ad]/50"
              >
                <h3 className="text-lg font-semibold text-[#171352]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#242424]/70">
                  {item.description}
                </p>

                <span className="mt-5 inline-block text-sm font-semibold text-[#1800ad]">
                  Open section →
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>
    );
  }