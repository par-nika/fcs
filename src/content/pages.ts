/**
 * Text for the inner public pages. Edit copy here, not in the JSX.
 * Everything below is the existing placeholder copy; replace it with
 * real text from FCS when it arrives. Don't invent facts.
 */

export type PageHeader = {
  title: string;
  description: string;
};

export type TeamContent = {
  kicker: string;
  title: string;
  link: { label: string; href: string };
  people: { no: string; city: string; name: string; role: string }[];
};

export const pages = {
  about: {
    header: {
      title: "About FCS",
      description:
        "Learn about our society, our mission, and how we approach consulting through collaboration and learning by doing.",
    } satisfies PageHeader,
    mission: {
      title: "Our mission and approach",
      body: "Content about the society’s mission, values, and approach will go here.",
    },
    team: {
      kicker: "The people",
      title: "Meet the team",
      link: { label: "All chapter teams", href: "/chapters" },
      people: [
        { no: "01", city: "Lisbon", name: "[Name Surname]", role: "[Founder & President]" },
        { no: "02", city: "Paris", name: "[Name Surname]", role: "[Chapter lead]" },
        { no: "03", city: "Berlin", name: "[Name Surname]", role: "[Chapter lead]" },
        { no: "04", city: "Lisbon", name: "[Name Surname]", role: "[Head of Learning Track]" },
      ],
    } satisfies TeamContent,
  },

  chapters: {
    header: {
      title: "Our chapters",
      description: "A student-led community connecting Lisbon, Paris, and Berlin.",
    } satisfies PageHeader,
    chapters: [
      { name: "Lisbon", detail: "Chapter information coming soon." },
      { name: "Paris", detail: "Chapter information coming soon." },
      { name: "Berlin", detail: "Chapter information coming soon." },
    ],
  },

  projects: {
    header: {
      title: "Projects & impact",
      description:
        "Explore the work, ideas, and outcomes created by our community.",
    } satisfies PageHeader,
    placeholder: "Project information and impact stories will be added here.",
  },

  news: {
    header: {
      title: "News & blog",
      description: "Updates, stories, and perspectives from across FCS.",
    } satisfies PageHeader,
    placeholder: "News articles and blog posts will be added here.",
  },

  contact: {
    header: {
      title: "Contact & partnerships",
      description:
        "Get in touch with FCS to explore collaborations, partnerships, or other opportunities.",
    } satisfies PageHeader,
    placeholder: "Contact information and partnership details will be added here.",
  },
};
