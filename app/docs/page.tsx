import type { Metadata } from "next";
import styles from "./shared.module.css";
import { plex } from "./fonts";
import { glyphs } from "@/lib/glyphs/docs";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { DocTree, type TreeEntry } from "./DocTree";
import {
  FOLDERS,
  docPath,
  docsIn,
  folderNo,
  getDocs,
  type Doc,
} from "@/lib/docs";

const SITE = "https://point7.be";
const URL = `${SITE}/docs`;
const TITLE = "Docs · Point7";
const DESCRIPTION =
  "The public knowledge repository of Point7: the thinking, decisions and experiments behind the studio.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Point7",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// Builds holds the products; Docs holds the reasoning behind them. The tree is
// built from the published docs: root documents first (readme.md), then the
// five folders, each with its count of published documents. A folder links
// only once it holds one.
function treeEntries(docs: Doc[]): TreeEntry[] {
  const rootDocs = docsIn(docs, null);
  const rows: Omit<TreeEntry, "no" | "glyph">[] = [
    ...(rootDocs.length
      ? rootDocs.map((doc) => ({
          name: `${doc.slug}.md`,
          readme: doc.slug === "readme",
          href: docPath(doc),
        }))
      : [{ name: "readme.md", readme: true }]),
    ...FOLDERS.map((folder) => {
      const count = docsIn(docs, folder).length;
      return {
        name: `${folderNo(folder)}-${folder}/`,
        folder: true,
        count,
        href: count ? `/docs/${folder}` : undefined,
      };
    }),
  ];
  return [
    { no: "01", name: "/docs", root: true },
    ...rows.map((row, i) => ({
      ...row,
      no: String(i + 2).padStart(2, "0"),
      glyph: i === rows.length - 1 ? "└──" : "├──",
    })),
  ];
}

export const revalidate = 3600;

export default async function DocsPage() {
  const entries = treeEntries(await getDocs());
  return (
    <div className={`page-shell ${plex.variable} ${styles.page}`}>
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
