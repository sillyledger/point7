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
      "A graveyard for my dead projects, and the exact moment each one gave up.",
    domain: "sourtoast.xyz",
    url: "https://sourtoast.xyz",
    code: [
      [c("// where projects go to die")],
      [p("graveyard.bury(project, {")],
      [p("  moment: "), s('"the exact one"')],
      [p("})")],
    ],
  },
  {
    slug: "random-facts",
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
  },
  {
    slug: "stupid-hit",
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
  },
];

export function getAbsurd(slug: string): AbsurdProject | undefined {
  return absurd.find((project) => project.slug === slug);
}
