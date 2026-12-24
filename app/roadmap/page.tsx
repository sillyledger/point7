import type { Metadata } from "next";
import styles from "../docs/shared.module.css";
import { plex } from "../docs/fonts";
import { DocTree, type TreeEntry } from "../docs/DocTree";
import { glyphs } from "@/lib/glyphs/roadmap";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { getRoadmaps } from "@/lib/roadmaps";

const URL = "https://point7.be/roadmap";
const TITLE = "Roadmap · Point7";
const DESCRIPTION =
  "What Point7 is building: planned, in progress and shipped, for every product.";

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
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export const revalidate = 3600;

export default async function RoadmapsPage() {
  const roadmaps = await getRoadmaps();
  const entries: TreeEntry[] = [
    { no: "01", name: "/roadmap", root: true },
    ...roadmaps.map((roadmap, i) => ({
      no: String(i + 2).padStart(2, "0"),
      glyph: i === roadmaps.length - 1 ? "└──" : "├──",
      name: `${roadmap.slug}/`,
      folder: true,
      href: `/roadmap/${roadmap.slug}`,
    })),
  ];

  return (
    <div className={`page-shell ${plex.variable} ${styles.page}`}>
      <div className={styles.top}>
        <Rule />
        <Nav active="builds" />

        <section className={styles.hero}>
          <div className="site-container">
            <h1 className={styles.heading}>
              <span className="sr-only">Roadmap</span>
              <GlyphTitle glyphs={glyphs} decorative />
            </h1>
            <p className={`${plex.className} ${styles.lead}`}>
              What I&apos;m building: planned, in progress and shipped, for
              every product.
            </p>
          </div>
        </section>
      </div>

      <main className="page-main">
        <section className={styles.treeSection} aria-label="Roadmaps">
          <DocTree entries={entries} command="cd roadmap" />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
