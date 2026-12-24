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
  /** Meta description of the detail page, when it isn't `description`. */
  metaDescription?: string;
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
  /** Optional status, shown as its own spec row. */
  status?: string;
  kind: string;
  lead: { before: string; strong?: string; after?: string };
  /** The closing text: one paragraph, or titled sections instead. */
  note?: string;
  sections?: { title: string; body: string }[];
  /** A link that closes the text. */
  more?: { label: string; href: string };
  /** The lead product: lit by default on the index. */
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
  {
    slug: "aegos",
    name: "aegos",
    href: "/builds/aegos",
    site: "https://www.aegosintel.com",
    domain: "aegosintel.com",
    description: "My personal AI brain. An experiment, not a product.",
    metaDescription:
      "aegos is a personal AI brain by Point7: Markdown files any AI can read first. An experiment, not a product.",
    command: '> ask("brain")',
    output: ["$ aegos open decisions.md", "$ aegos add lesson", "✓ saved · approved"],
    os: "Web",
    runsOn: "Point7 OS, with DeepSeek in the chat",
    kind: "personal AI brain",
    status: "experiment, in progress",
    lead: {
      before:
        "One brain for every AI I use. aegos is a set of files about how I work, what I've decided and what I've learned, so an AI can read them before it helps me.",
    },
    sections: [
      {
        title: "What it is",
        body: "aegos is not an AI model. It's a folder of Markdown files that I own. The model on top can change, and the brain stays the same.",
      },
      {
        title: "How it works",
        body: "The brain holds the files, and every file keeps its history. The chat answers from those files. The inbox is where I drop new information. Nothing is saved until I approve it.",
      },
      {
        title: "Why I built it",
        body: "I use Claude every day, and most of what it knew about how I work lived in one place. I had a backup for the tool, but not for the brain.",
      },
      {
        title: "What comes next",
        body: "Many files are still empty, so filling them comes first. After that, I want a copy of the brain outside my dashboard that any AI tool can read. Later, aegos should notice patterns in how I work and suggest its own updates, which I approve or reject.",
      },
      {
        title: "Not a product",
        body: "aegos has one user: me. There's no sign-up, no pricing and nothing for sale.",
      },
    ],
    more: {
      label: "Read how it started",
      href: "https://www.pieterborremans.com/blog/building-aegos-ai-brain",
    },
  },
];

export function getBuild(slug: string): Build | undefined {
  return builds.find((build) => build.slug === slug);
}
