export type TokenKind = "comment" | "string" | "keyword" | "plain";
export type Token = { text: string; kind: TokenKind };
/** One line of a snippet. An empty array is a blank line. */
export type CodeLine = Token[];

export type AbsurdProject = {
  slug: string;
  name: string;
  description: string;
  /** Optional hero-only version of the description, with inline [label](url) links. */
  heroLead?: string;
  domain: string;
  url: string;
  code: CodeLine[];

  /** When it was built, as a short answer: "One afternoon." */
  buildTime: string;
  /** What did the building. Tools and models, not a stack list. */
  builtWith: string;
  /** Why it exists. Usually the joke is the honest answer. */
  purpose: string;
  /** One or two short paragraphs: what it is and where it came from. */
  story: string[];
};

const p = (text: string): Token => ({ text, kind: "plain" });
const c = (text: string): Token => ({ text, kind: "comment" });
const s = (text: string): Token => ({ text, kind: "string" });
const k = (text: string): Token => ({ text, kind: "keyword" });

export const absurd: AbsurdProject[] = [
  {
    slug: "sourtoast",
    name: "SourToast",
    description: "A graveyard for dead projects, built with Hy4 Flash in OpenCode.",
    heroLead:
      "A graveyard for dead projects, [built with Hy4 Flash in OpenCode](https://www.pieterborremans.com/blog/sour-toast-live-hy4-flash).",
    domain: "sourtoast.xyz",
    url: "https://sourtoast.xyz",
    code: [
      [c("// where projects go to die")],
      [p("graveyard.bury(project, {")],
      [p("  moment: "), s('"the exact one"')],
      [p("})")],
    ],
    buildTime: "Four or five hours, deployment and domain included.",
    builtWith: "Hy4 Flash in OpenCode, in one chat.",
    purpose: "A record of what I tried, with no maintenance until something else dies.",
    story: [
      "The domain was almost an undercover identity. That idea went straight to the bin, and the graveyard won: six projects, each with a cause of death and the exact moment it went sour. Kevin the sourdough starter got flagged for spam; a bread podcast interviewed itself; the NFT toast arrived cold.",
      "The layout was inspired by opencode.ai. Hy4 Flash one-shotted 80% of the requests, suggested the expandable boxes and cut the palette down, then shipped it in one chat.",
    ],
  },
  {
    slug: "randomfacts",
    name: "Random Facts",
    description:
      "A growing collection of random facts from all over the world.",
    domain: "randomfacts.site",
    url: "https://randomfacts.site",
    code: [
      [k("import"), p(" { facts } "), k("from"), p(" "), s('"@point7/world"')],
      [],
      [p("facts.random()")],
      [c("// → you didn't need this")],
    ],
    buildTime:
      "Two months, one long break, and almost a third of a week's Claude limit spent on a swipe gesture.",
    builtWith: "Claude Code, the Stupid Hit setup, and a big JSON file of facts.",
    purpose: "A party trick with a JSON file behind it.",
    story: [
      "Five hundred facts in a big JSON file, a card you swipe, a surprise button and a share button. The plan is around 50 more facts a month, enough to keep it alive without turning it into a job.",
      "It came off the [Idea Bench](https://www.pieterborremans.com/idea-bench) on the same setup as [Stupid Hit](https://point7.be/absurd/stupidhit). Most of the friction was one argument with Claude: swipe left means next card, every time.",
    ],
  },
  {
    slug: "stupidhit",
    name: "Stupid Hit",
    description: "A $12 typo, a 19-year-old domain, and 401 terrible ideas.",
    domain: "stupidhit.com",
    url: "https://stupidhit.com",
    code: [
      [k("const"), p(" domain = "), s('"stupidhit.com"')],
      [p("domain.age   "), c("// 19 years")],
      [p("domain.plan  "), c("// none")],
      [p("ship(domain)")],
    ],
    buildTime: "One afternoon, on the kitchen table.",
    builtWith: "Claude Code, with Gemini for the idea and sanity checks.",
    purpose: "A place in the portfolio for ideas too dumb for the serious stuff.",
    story: [
      "A fat-fingered domain search turned up a clean .com registered in 2007 and still unclaimed. It cost $8.88 out of the $12 I found in an old PayPal account. Gemini suggested what to do with it; Claude Code built the first version in an afternoon, with Gemini and Claude sanity-checking the rest.",
      "It shipped as a ticket stub with 300 handwritten entries, no AI filler, six categories, two vote chips and a stupid score out of ten. [The write-up](https://www.pieterborremans.com/blog/12-dollars-typo-dumbest-website) has the typo, the $12 and the afternoon. The repo is now at 401 entries, with votes backed by Supabase.",
    ],
  },
];

export function getAbsurd(slug: string): AbsurdProject | undefined {
  return absurd.find((project) => project.slug === slug);
}
