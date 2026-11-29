/**
 * Homepage text, section by section, in page order.
 * Edit copy here, not in the components in src/components/home/.
 *
 * Rules: never invent FCS facts (names, dates, numbers, partners).
 * Unknown details stay as visible [bracketed] placeholders.
 * Photo labels describe the picture we still need; the brackets are
 * added by <PhotoPlaceholder>.
 */

export type Link = { label: string; href: string };

export type HeroContent = {
  kicker: string;
  title: string;
  intro: string;
  primary: Link;
  secondary: Link;
  photoLabel: string;
  photoCaption: string;
};

export type WhatWeDoContent = {
  kicker: string;
  title: string;
  items: { no: string; title: string; body: string }[];
};

export type TeamContent = {
  kicker: string;
  title: string;
  link: Link;
  people: { no: string; city: string; name: string; role: string }[];
};

export type ChaptersContent = {
  kicker: string;
  title: string;
  chapters: { name: string; lead: string; href: string }[];
};

export type SpeakerSeriesContent = {
  kicker: string;
  title: string;
  intro: string;
  volume: string;
  /** null until there is an episodes page to link to. */
  link: Link | null;
  episodes: { no: string; speaker: string; date: string; role: string }[];
};

export type NewsContent = {
  kicker: string;
  title: string;
  items: { date: string; title: string; tag: string; href: string }[];
};

export type MembershipContent = {
  title: string;
  body: string;
  primary: Link;
  secondary: Link;
  signoff: string[];
};

export const home: {
  hero: HeroContent;
  whatWeDo: WhatWeDoContent;
  team: TeamContent;
  chapters: ChaptersContent;
  speakerSeries: SpeakerSeriesContent;
  news: NewsContent;
  membership: MembershipContent;
} = {
  hero: {
    kicker: "File Nº 01 — The society",
    title:
      "Bridging the gap between the consulting industry and Forward College students.",
    intro:
      "A student-led society running workshops, speaker sessions and project work across our chapters in Lisbon, Paris and Berlin.",
    primary: { label: "Meet the people", href: "#people" },
    secondary: { label: "Explore chapters", href: "#chapters" },
    photoLabel: "Photo — members mid-conversation, candid, warm light",
    photoCaption: "[Lisbon chapter, date]",
  },

  whatWeDo: {
    kicker: "What we do",
    title: "Learning by doing, alongside people who do it for a living.",
    items: [
      {
        no: "01",
        title: "Learning track",
        body: "Workshops and case practice that build the core consulting toolkit.",
      },
      {
        no: "02",
        title: "Project track",
        body: "Members work in teams on real project briefs. [Confirm who the projects are with.]",
      },
      {
        no: "03",
        title: "Professional Consulting Insights",
        body: "Our speaker series: conversations with practitioners from across the industry.",
      },
    ],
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
  },

  chapters: {
    kicker: "Our locals",
    title: "Operating in three countries",
    // No per-chapter pages yet, so each card opens the chapters page.
    chapters: [
      { name: "Lisbon", lead: "[Name]", href: "/chapters" },
      { name: "Paris", lead: "[Name]", href: "/chapters" },
      { name: "Berlin", lead: "[Name]", href: "/chapters" },
    ],
  },

  speakerSeries: {
    kicker: "Professional Consulting Insights · Vol. 2",
    title: "The speaker series",
    intro:
      "Each episode brings a practitioner in to talk about the work, the path into it, and the questions members bring.",
    volume: "2",
    link: null,
    episodes: [
      { no: "01", speaker: "[Speaker name]", date: "[Date]", role: "[Role, Firm]" },
      { no: "02", speaker: "[Speaker name]", date: "[Date]", role: "[Role, Firm]" },
      { no: "03", speaker: "[Speaker name]", date: "[Date]", role: "[Role, Firm]" },
    ],
  },

  news: {
    kicker: "Journal",
    title: "News & updates",
    items: [
      { date: "[DD.MM.YY]", title: "Inaugural FCS meeting — Lisbon", tag: "Chapter", href: "/news" },
      { date: "[DD.MM.YY]", title: "[Speaker highlights — Vol. 2, Ep. 1]", tag: "Insights", href: "/news" },
      { date: "[DD.MM.YY]", title: "[Next headline]", tag: "Society", href: "/news" },
    ],
  },

  membership: {
    title: "Membership is open to Forward College students.",
    body: "Register with your @forward-college.eu address. Every new account is reviewed and approved by the FCS team.",
    primary: { label: "Register", href: "/signup" },
    secondary: { label: "Member sign in", href: "/login" },
    signoff: ["Best regards,", "The FCS team."],
  },
};
