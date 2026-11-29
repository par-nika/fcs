/**
 * Text for the inner public pages. Edit copy here, not in the JSX.
 * Everything below is the existing placeholder copy; replace it with
 * real text from FCS when it arrives. Don't invent facts.
 */

export type PageHeader = {
  title: string;
  description: string;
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
