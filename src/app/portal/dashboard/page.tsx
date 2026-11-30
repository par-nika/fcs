import Link from "next/link";
import PortalSection from "@/components/PortalSection";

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
    <PortalSection
      title="Dashboard"
      description="Your starting point for chapter activity, meetings, learning, and project work."
    >
      <h2 className="font-heading text-[34px] font-bold uppercase leading-none text-navy">
        Your workspace
      </h2>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex h-full flex-col border border-navy/16 bg-off-white px-7 pt-7.5 pb-7 transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
            >
              <h3 className="font-heading text-[32px] font-bold uppercase leading-none text-navy">
                {item.title}
              </h3>

              <p className="mt-3 leading-relaxed text-muted">
                {item.description}
              </p>

              <span className="mt-auto pt-6 text-sm font-bold text-navy group-hover:text-blue">
                Open section <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PortalSection>
  );
}
