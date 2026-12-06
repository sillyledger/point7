import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "../shared.module.css";
import { glyphs } from "@/lib/glyphs/experiments";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { DocTree, type TreeEntry } from "../DocTree";

const SITE = "https://point7.be";
const URL = `${SITE}/docs/experiments`;
const TITLE = "Experiments · Point 7 Docs";
const DESCRIPTION =
  "Experiments from Point 7: the things tried, measured and abandoned, and what came of them.";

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

// The tree is the index. Each experiment gets one document page.
const entries: TreeEntry[] = [
  { no: "01", name: "/experiments", root: true },
  {
    no: "02",
    glyph: "└──",
    name: "The $168M Challenge",
    href: "/docs/experiments/168m",
  },
];

export default function ExperimentsPage() {
  return (
    <div className={`page-shell ${styles.page}`}>
      <div className={styles.top}>
        <Rule />
        <Nav active="docs" />

        <section className={styles.hero}>
          <div className="site-container">
            <h1 className={styles.heading}>
              <span className="sr-only">Experiments</span>
              <GlyphTitle glyphs={glyphs} decorative />
            </h1>
            <p className={`${plex.className} ${styles.lead}`}>
              Things worth trying, and what came of them. Failed ideas live
              here too; the Absurd pages hold the ones that became public.
            </p>
          </div>
        </section>
      </div>

      <main className="page-main">
        <section className={styles.treeSection} aria-label="Experiments tree">
          <DocTree entries={entries} command="cd experiments" />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
