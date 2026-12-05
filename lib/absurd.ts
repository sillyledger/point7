export type TokenKind = "comment" | "string" | "keyword" | "plain";
export type Token = { text: string; kind: TokenKind };
/** One line of a snippet. An empty array is a blank line. */
export type CodeLine = Token[];

export type AbsurdProject = {
  slug: string;
  name: string;
  description: string;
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
    description:
      "A graveyard for dead projects, and the exact moment each one gave up.",
    domain: "sourtoast.xyz",
    url: "https://sourtoast.xyz",
    code: [
      [c("// where projects go to die")],
      [p("graveyard.bury(project, {")],
      [p("  moment: "), s('"the exact one"')],
      [p("})")],
    ],
    buildTime: "One afternoon.",
    builtWith: "Hy4-Flash in Opencode, one prompt at a time.",
    purpose: "None, unless bragging about dead projects counts.",
    story: [
      "Four projects in the ground, each with a cause of death and the exact moment it stopped being worth the effort. Cooked, undecided, mislabelled, burnt — that is the whole taxonomy.",
      "It started as a note on my phone that I kept rewriting and never published. Now it is a website, which is a worse place to keep a note and a better place to admit one.",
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
    buildTime: "Two evenings, mostly on the card layout.",
    builtWith: "Hy4-Flash in Opencode, plus a spreadsheet of facts.",
    purpose: "A party trick with a database behind it.",
    story: [
      "Five hundred facts, one at a time, each with a category and a source. The whole interface is a single card you can swipe.",
      "It exists because I kept looking things up and forgetting them. Writing them down did not help either, so now they are a website.",
    ],
  },
  {
    slug: "stupidhit",
    name: "Stupid Hit",
    description: "A 2am idea, built on a 19-year-old domain.",
    domain: "stupidhit.com",
    url: "https://stupidhit.com",
    code: [
      [k("const"), p(" domain = "), s('"stupidhit.com"')],
      [p("domain.age   "), c("// 19 years")],
      [p("domain.plan  "), c("// none")],
      [p("ship(domain)")],
    ],
    buildTime: "One night, finished before I could talk myself out of it.",
    builtWith: "Hy4-Flash in Opencode, from an empty repo.",
    purpose: "Proving that being first beats being good, repeatedly.",
    story: [
      "Four hundred and one terrible ideas that worked anyway, ranked and argued about. Every entry gets a stupid score out of ten.",
      "The domain was registered in 2007 and did nothing for nineteen years. This is the least it could do.",
    ],
  },
];

export function getAbsurd(slug: string): AbsurdProject | undefined {
  return absurd.find((project) => project.slug === slug);
}
