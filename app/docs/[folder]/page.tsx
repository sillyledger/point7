import type { Metadata } from "next";
import { notFound } from "next/navigation";
import styles from "../shared.module.css";
import { plex } from "../fonts";
import { folderGlyphs } from "@/lib/glyphs/docs-folders";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { DocTree, type TreeEntry } from "../DocTree";
import { DocArticle, docMetadata } from "../DocArticle";
import { DocPath } from "../DocPath";
import {
  FOLDERS,
  FOLDER_LEADS,
  docPath,
  docsIn,
  findDoc,
  getDocs,
  isFolder,
  type Folder,
} from "@/lib/docs";

const SITE = "https://point7.be";

export const revalidate = 3600;

// The five folders, plus documents that sit in the docs root (readme.md).
export async function generateStaticParams() {
  const docs = await getDocs();
  return [
    ...FOLDERS.map((folder) => ({ folder })),
    ...docsIn(docs, null)
      .filter((doc) => !isFolder(doc.slug))
      .map((doc) => ({ folder: doc.slug })),
  ];
}

const title = (folder: Folder) =>
  `${folder.charAt(0).toUpperCase()}${folder.slice(1)}`;

export async function generateMetadata({
  params,
}: PageProps<"/docs/[folder]">): Promise<Metadata> {
  const { folder } = await params;
  if (!isFolder(folder)) {
    const doc = findDoc(await getDocs(), null, folder);
    return doc ? docMetadata(doc) : {};
  }
  const url = `${SITE}/docs/${folder}`;
  const name = `${title(folder)} · Point7 Docs`;
  const description = FOLDER_LEADS[folder];
  return {
    title: name,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: name,
      description,
      siteName: "Point7",
    },
    twitter: { card: "summary", title: name, description },
  };
}

export default async function DocsFolderPage({
  params,
}: PageProps<"/docs/[folder]">) {
  const { folder } = await params;
  const docs = await getDocs();

  // /docs/readme and other documents in the docs root.
  if (!isFolder(folder)) {
    const doc = findDoc(docs, null, folder);
    if (!doc) notFound();
    return <DocArticle doc={doc} docs={docs} />;
  }

  const inFolder = docsIn(docs, folder);
  const rows: TreeEntry[] = inFolder.length
    ? inFolder.map((doc, i) => ({
        no: String(i + 3).padStart(2, "0"),
        glyph: i === inFolder.length - 1 ? "└──" : "├──",
        name: `${doc.slug}.md`,
        summary: doc.summary || undefined,
        href: docPath(doc),
      }))
    : [{ no: "03", glyph: "└──", name: ".gitkeep" }];
  const entries: TreeEntry[] = [
    { no: "01", name: `/${folder}`, root: true },
    { no: "02", glyph: "├──", name: "../", href: "/docs" },
    ...rows,
  ];
  const glyphs = folderGlyphs[folder];

  return (
    <div className={`page-shell ${plex.variable} ${styles.page}`}>
      <div className={styles.top}>
        <Rule />
        <Nav active="docs" />

        <section className={styles.hero}>
          <div className="site-container">
            <p className={`label ${styles.path}`}>
              <DocPath
                parts={[
                  { name: "point7.be" },
                  { name: "docs", href: "/docs" },
                  { name: folder },
                  { name: "" },
                ]}
              />
            </p>
            <h1 className={styles.heading}>
              <span className="sr-only">{title(folder)}</span>
              {glyphs ? (
                <GlyphTitle glyphs={glyphs} decorative />
              ) : (
                <span className="display" aria-hidden="true">
                  {folder}
                </span>
              )}
            </h1>
            <p className={`${plex.className} ${styles.lead}`}>
              {FOLDER_LEADS[folder]}
            </p>
          </div>
        </section>
      </div>

      <main className="page-main">
        <section
          className={styles.treeSection}
          aria-label={`${title(folder)} tree`}
        >
          <DocTree entries={entries} command={`cd ${folder}`} />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
