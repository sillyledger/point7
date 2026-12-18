/**
 * The products on /builds. One record drives the index panels and the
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
  /** Optional category, shown instead of `kind` in the spec row. */
  category?: string;
  /** Free products carry a zero-price Offer in structured data. */
  free?: boolean;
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
    description:
      "A split-view docs editor. Web is live, Mac is in beta, iPadOS in 2027.",
    command: '> split("view")',
    output: ["$ two open draft.md", "$ two split 50/50", "✓ saved · web"],
    os: "Web, macOS",
    runsOn: "Web live · Mac beta · iPadOS in 2027",
    kind: "docs editor",
    lead: {
      before: "A docs editor with a split-view screen. ",
      strong: "Web is live. Mac is in beta. iPadOS in 2027.",
    },
    note: "TWO is a docs editor built around a split view. The web app is live, the Mac app is in beta, and iPadOS is planned for 2027.",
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
    output: ["$ brew import page.html", '$ brew tap "tidy up"', "✓ words in your cup"],
    os: "Web",
    runsOn: "Web · phone, no download · iOS coming in 2027",
    category: "SaaS · Education",
    kind: "notebook",
    lead: {
      before: "Bring in something you read, tap a word, and Study Brew brings it back until you know it. ",
      strong: "A notebook for English learners.",
    },
    note: "A page, PDF or your own text becomes a clean note. Tap a word for its meaning, save it, and bring it back in a short daily review. No ads, nothing generated live, and every story is free.",
  },
  {
    slug: "sorano",
    name: "sorano",
    proper: "Sorano",
    href: "/builds/sorano",
    site: "https://www.sorano.space",
    domain: "sorano.space",
    description:
      "Roadmap, changelog and community votes. Free SaaS, no paywalls.",
    command: '> vote("roadmap")',
    output: ["$ sorano roadmap", "$ sorano changelog", "✓ free · no paywalls"],
    os: "Web",
    runsOn: "Web",
    category: "Free SaaS · Roadmaps",
    free: true,
    kind: "roadmap · changelog",
    lead: {
      before: "Roadmap, changelog and community votes. ",
      strong: "Free SaaS, no paywalls.",
      after: " What shipped, what is planned, what people want next.",
    },
    note: "Sorano is a home for the roadmap, the changelog and the votes between them. See what shipped, follow what is planned, and vote on what should come next. Free, with no paywalls.",
  },
  {
    slug: "stackdesk",
    name: "stackdesk",
    proper: "Stackdesk",
    href: "/builds/stackdesk",
    site: "https://stackdesk.work",
    domain: "stackdesk.work",
    description: "A hand-picked directory of software tools. Free to submit.",
    command: '> browse("tools")',
    output: ["$ stackdesk search", "$ stackdesk submit", "✓ free to submit · reviewed by hand"],
    os: "Web",
    runsOn: "Web",
    category: "Directory · Software tools",
    free: true,
    kind: "tool directory",
    lead: {
      before: "Browse software tools by category and search. ",
      strong: "A hand-picked directory.",
      after: " Live since December 2026.",
    },
    note: "Stackdesk is a directory of software tools you can browse by category and search. Owners can submit a tool for free and every submission is reviewed by hand. There is one clearly labelled sponsor spot. It started as Harova, was redesigned and rebranded as Stackdesk in December 2026, and harova.xyz now redirects to it. Built with Next.js on Vercel, with the directory data managed in Ryoka OS.",
  },
];

export function getBuild(slug: string): Build | undefined {
  return builds.find((build) => build.slug === slug);
}
