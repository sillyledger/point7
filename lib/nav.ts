/** The site's navigation tree. The inline desktop bar shows only the top level. */
export type NavLink = {
  key: string;
  href: string;
  label: string;
  children?: readonly NavLink[];
};

export const navLinks: readonly NavLink[] = [
  { key: "about", href: "/about", label: "about" },
  {
    key: "builds",
    href: "/builds",
    label: "builds",
    children: [
      { key: "two", href: "/builds/two", label: "two" },
      { key: "study-brew", href: "/builds/study-brew", label: "study brew" },
      { key: "sorano", href: "/builds/sorano", label: "sorano" },
      { key: "stackdesk", href: "/builds/stackdesk", label: "stackdesk" },
      { key: "aegos", href: "/builds/aegos", label: "aegos" },
    ],
  },
  {
    key: "docs",
    href: "/docs",
    label: "docs",
    children: [
      { key: "foundation", href: "/docs/foundation", label: "foundation" },
      { key: "strategy", href: "/docs/strategy", label: "strategy" },
      { key: "research", href: "/docs/research", label: "research" },
      { key: "experiments", href: "/docs/experiments", label: "experiments" },
      { key: "infrastructure", href: "/docs/infrastructure", label: "infrastructure" },
    ],
  },
  {
    key: "media",
    href: "/media",
    label: "media",
    children: [
      { key: "content", href: "/media/content", label: "content" },
      {
        key: "podcasts",
        href: "/media/podcasts",
        label: "podcasts",
        children: [
          { key: "story-valley", href: "/media/podcasts/story-valley", label: "story valley" },
          { key: "story-brew", href: "/media/podcasts/story-brew", label: "story brew" },
          { key: "study-brew-podcast", href: "/media/podcasts/study-brew", label: "study brew" },
          { key: "echo-room", href: "/media/podcasts/echo-room", label: "echo room" },
          { key: "benchmark", href: "/media/podcasts/benchmark", label: "benchmark" },
        ],
      },
    ],
  },
  {
    key: "absurd",
    href: "/absurd",
    label: "absurd",
    children: [
      { key: "sourtoast", href: "/absurd/sourtoast", label: "sourtoast" },
      { key: "randomfacts", href: "/absurd/randomfacts", label: "randomfacts" },
      { key: "stupidhit", href: "/absurd/stupidhit", label: "stupidhit" },
    ],
  },
  { key: "contact", href: "/contact", label: "contact" },
];

export type NavKey = (typeof navLinks)[number]["key"];
