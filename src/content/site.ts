/**
 * Text for the public site shell (header and footer).
 * Edit copy here, not in the components. Anything in [brackets] is a
 * placeholder waiting for real information from FCS.
 */

export type NavLink = { label: string; href: string };

export const site = {
  name: "Forward's Consulting Society",
  utilityLine: "Lisbon — Paris — Berlin · Est. 2025",

  nav: [
    { label: "About", href: "/about" },
    { label: "Chapters", href: "/chapters" },
    // There is no Insights page yet, so this points at the homepage section.
    { label: "Insights", href: "/#insights" },
    { label: "Projects", href: "/projects" },
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],

  join: { label: "Join FCS", href: "/signup" } satisfies NavLink,
  // /portal sends signed-out visitors to login and members into the portal.
  portal: { label: "Member portal", href: "/portal" } satisfies NavLink,

  footer: {
    columns: [
      {
        heading: "Society",
        links: [
          { label: "About", href: "/about" },
          { label: "Chapters", href: "/chapters" },
          { label: "Projects", href: "/projects" },
          { label: "News", href: "/news" },
        ],
      },
      {
        heading: "Members",
        links: [
          { label: "Sign in", href: "/login" },
          { label: "Register", href: "/signup" },
        ],
      },
      {
        heading: "Contact",
        // `href: null` renders plain text until the real address/URL is known.
        links: [
          { label: "[contact email]", href: null },
          { label: "[Instagram URL]", href: null },
          { label: "[LinkedIn URL]", href: null },
        ],
      },
    ] satisfies { heading: string; links: { label: string; href: string | null }[] }[],
    copyright:
      "© Forward's Consulting Society · Est. 2025 · Lisbon · Paris · Berlin",
  },
};
