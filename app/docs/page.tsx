import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "./shared.module.css";
import { glyphs } from "@/lib/glyphs/docs";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { DocTree, type TreeEntry } from "./DocTree";

const SITE = "https://point7.be";
const URL = `${SITE}/docs`;
const TITLE = "Docs · Point 7";
const DESCRIPTION =
  "The public knowledge repository of Point 7: the thinking, decisions and experiments behind the studio.";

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

// Builds holds the products; Docs holds the reasoning behind them. Only the
// folder index has a destination so far — documents are added page by page.
const entries: TreeEntry[] = [
  { no: "01", name: "/docs", root: true },
  { no: "02", glyph: "├──", name: "readme.md", readme: true },
  { no: "03", glyph: "├──", name: "01-foundation/", folder: true },
  {
    no: "04",
    glyph: "├──",
    name: "02-strategy/",
    folder: true,
    href: "/docs/strategy",
  },
  { no: "05", glyph: "├──", name: "03-research/", folder: true },
  {
    no: "06",
    glyph: "├──",
    name: "04-experiments/",
    folder: true,
    href: "/docs/experiments",
  },
  { no: "07", glyph: "└──", name: "05-infrastructure/", folder: true },
];

export default function DocsPage() {
  return (
    <div className={`page-shell ${styles.page}`}>
      <div className={styles.top}>
        <Rule />
        <Nav active="docs" />

        <section className={styles.hero}>
          <div className="site-container">
            <h1 className={styles.heading}>
              <span className="sr-only">Docs</span>
              <GlyphTitle glyphs={glyphs} decorative />
            </h1>
            <p className={`${plex.className} ${styles.lead}`}>
              The public knowledge repository of Point7.
            </p>
          </div>
        </section>
      </div>

      <main className="page-main">
        <section className={styles.treeSection} aria-label="Document tree">
          <DocTree entries={entries} command="cd docs" />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
