import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "../shared.module.css";
import { glyphs } from "@/lib/glyphs/strategy";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { DocTree, type TreeEntry } from "../DocTree";

const SITE = "https://point7.be";
const URL = `${SITE}/docs/strategy`;
const TITLE = "Strategy · Point 7 Docs";
const DESCRIPTION =
  "Why the Point 7 products exist: the original problems, design decisions and long-term thinking behind TWO and Study Brew.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Point 7",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

// One page per product thesis. The pages themselves come later; the tree is
// here first so the addresses are stable.
const entries: TreeEntry[] = [
  { no: "01", name: "/strategy", root: true },
  { no: "02", glyph: "├──", name: "two.md" },
  { no: "03", glyph: "└──", name: "study-brew.md" },
];

export default function StrategyPage() {
  return (
    <div className={`page-shell ${styles.page}`}>
      <div className={styles.top}>
        <Rule />
        <Nav active="docs" />

        <section className={styles.hero}>
          <div className="site-container">
            <h1 className={styles.heading}>
              <span className="sr-only">Strategy</span>
              <GlyphTitle glyphs={glyphs} decorative />
            </h1>
            <p className={`${plex.className} ${styles.lead}`}>
              Why the products exist, written down: the original problem, the
              decisions made, and what was deliberately left out.
            </p>
          </div>
        </section>
      </div>

      <main className="page-main">
        <section className={styles.treeSection} aria-label="Strategy tree">
          <DocTree entries={entries} command="cd strategy" />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
