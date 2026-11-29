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
      <h2 className="text-xl font-bold text-[#171352]">Your workspace</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardItems.map((item) => (
          <Link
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
          </Link>
        ))}
      </div>
    </PortalSection>
  );
}
