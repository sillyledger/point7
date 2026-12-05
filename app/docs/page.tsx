import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "./docs.module.css";
import { glyphs } from "@/lib/glyphs/docs";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";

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

// The editorial face for the lead, as on the other subpages.
const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

// The tree is the navigation. Entries stay inert until their documents exist;
// each one will become a link to /docs/<area>/<slug> without changing this page.
const entries = [
  { no: "01", glyph: "", name: "/docs", root: true, readme: false, folder: false },
  { no: "02", glyph: "├──", name: "readme.md", root: false, readme: true, folder: false },
  { no: "03", glyph: "├──", name: "01-foundation/", root: false, readme: false, folder: true },
  { no: "04", glyph: "├──", name: "02-strategy/", root: false, readme: false, folder: true },
  { no: "05", glyph: "├──", name: "03-projects/", root: false, readme: false, folder: true },
  { no: "06", glyph: "├──", name: "04-research/", root: false, readme: false, folder: true },
  { no: "07", glyph: "├──", name: "05-experiments/", root: false, readme: false, folder: true },
  { no: "08", glyph: "└──", name: "06-infrastructure/", root: false, readme: false, folder: true },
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
          <div className={styles.column}>
            <div className={styles.tree}>
              <div className={styles.gutter} aria-hidden="true" />
              {entries.map((entry) => (
                <div
                  key={entry.no}
                  className={`${styles.line} ${entry.root ? styles.root : ""}`}
                >
                  <span className={styles.no}>{entry.no}</span>
                  <span className={styles.glyph} aria-hidden="true">
                    {entry.glyph}
                  </span>
                  <span
                    className={`${styles.name} ${entry.readme ? styles.readme : ""}`}
                  >
                    {entry.folder && (
                      <span className={styles.chev} aria-hidden="true">
                        ›
                      </span>
                    )}
                    {entry.name}
                  </span>
                </div>
              ))}
            </div>

            <p className={styles.prompt}>
              <span>$</span> cd docs
              <i className={styles.cursor} aria-hidden="true" />
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
