/**
 * The three products on /builds. One record drives the index panels and the
 * internal detail pages; `site` is the product's own domain.
 */
export type Build = {
  slug: string;
  /** As set on the page: the site is lowercase everywhere. */
  name: string;
  /** The product's own casing, for structured data and detail metadata. */
  proper?: string;
  /** Internal detail page. */
  href: string;
  /** The product itself. */
  site: string;
  domain: string;
  description: string;
  command: string;
  output: [string, string, string];
  /** Structured-data operating system. */
  os: string;
  /** Display form in the spec row. */
  runsOn: string;
  kind: string;
  lead: { before: string; strong: string; after?: string };
  note: string;
  /** The lead product: lit by default, and the widest column on the index. */
  main?: boolean;
};

export const builds: Build[] = [
  {
    slug: "two",
    name: "two",
    proper: "TWO",
    href: "/builds/two",
    site: "https://www.two.so",
    domain: "two.so",
    description: "A docs editor with a split-view screen, designed for iPad.",
    command: '> split("view")',
    output: ["$ two open draft.md", "$ two split 50/50", "✓ saved · ipad"],
    os: "iPadOS, Web",
    runsOn: "iPadOS · Web",
    kind: "docs editor",
    lead: {
      before: "A docs editor with a split-view screen, designed for iPad. ",
      strong: "One document, two panes.",
    },
    note: "TWO is a docs editor built around a split view. The split is the point: one document open on both sides, on a screen made for writing with your hands.",
    main: true,
  },
  {
    slug: "study-brew",
    name: "study brew",
    proper: "Study Brew",
    href: "/builds/study-brew",
    site: "https://studybrew.co",
    domain: "studybrew.co",
    description: "The notebook for English learners.",
    command: '> learn("english")',
    output: ['$ brew add "keigo"', "$ brew review --due", "✓ words stick"],
    os: "Web",
    runsOn: "Web",
    kind: "notebook",
    lead: {
      before: "The notebook for English learners. ",
      strong: "Save a word, review it later, keep the ones that stick.",
    },
    note: "Study Brew is a notebook for English learners. Add a word, bring back what is due, and keep the ones that stay with you.",
  },
  {
    slug: "sorano",
    name: "sorano",
    proper: "Sorano",
    href: "/builds/sorano",
    site: "https://www.sorano.space",
    domain: "sorano.space",
    description: "Roadmap, changelog and community votes.",
    command: '> vote("roadmap")',
    output: ["$ sorano roadmap", "$ sorano changelog", "✓ votes open"],
    os: "Web",
    runsOn: "Web",
    kind: "roadmap · changelog",
    lead: {
      before: "Roadmap, changelog and community votes. ",
      strong: "What shipped, what is planned, what people want next.",
    },
    note: "Sorano is a home for the roadmap, the changelog and the votes between them. See what shipped, follow what is planned, and vote on what should come next.",
  },
];

export function getBuild(slug: string): Build | undefined {
  return builds.find((build) => build.slug === slug);
}
