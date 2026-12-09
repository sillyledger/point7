import type { Metadata } from "next";
import Link from "next/link";
import shared from "./shared.module.css";
import styles from "./doc.module.css";
import prose from "./prose.module.css";
import { plex } from "./fonts";
import { DocTree, type TreeEntry } from "./DocTree";
import { DocPath } from "./DocPath";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, docGraph, type Crumb } from "@/lib/schema";
import {
  FOLDERS,
  docPath,
  docsIn,
  folderNo,
  formatDate,
  linkedFrom,
  plainText,
  prepareBody,
  type Doc,
} from "@/lib/docs";

const SITE = "https://point7.be";

const fileName = (doc: Doc) => `${doc.slug}.md`;
const fullPath = (doc: Doc) =>
  doc.folder ? `docs/${doc.folder}/${fileName(doc)}` : `docs/${fileName(doc)}`;

export function docMetadata(doc: Doc): Metadata {
  const url = `${SITE}${docPath(doc)}`;
  const title = `${doc.title} · Point7 Docs`;
  const description = doc.summary || undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: "Point7",
      publishedTime: doc.created_at,
      modifiedTime: doc.updated_at,
    },
    twitter: { card: "summary", title, description },
  };
}

/** Rows in the DocTree style: one .md file per document. */
function fileRows(root: string, list: Doc[]): TreeEntry[] {
  return [
    { no: "01", name: root, root: true },
    ...list.map((doc, i) => ({
      no: String(i + 2).padStart(2, "0"),
      glyph: i === list.length - 1 ? "└──" : "├──",
      name: fullPath(doc).replace(/^docs\//, ""),
      summary: doc.summary || undefined,
      href: docPath(doc),
    })),
  ];
}

/** The repo-style file tree in the left column: every published document. */
function FileTree({ docs, current }: { docs: Doc[]; current: Doc }) {
  const roots = docsIn(docs, null);
  const folders = FOLDERS.filter((f) => docsIn(docs, f).length);
  return (
    <nav className={styles.files} aria-label="All documents">
      <Link href="/docs" className={styles.filesRoot}>
        /docs
      </Link>
      <ul className={styles.fileList}>
        {roots.map((doc) => (
          <li key={doc.id}>
            <Link
              href={docPath(doc)}
              className={styles.file}
              aria-current={doc.id === current.id ? "page" : undefined}
            >
              {fileName(doc)}
            </Link>
          </li>
        ))}
        {folders.map((folder) => (
          <li key={folder}>
            <Link href={`/docs/${folder}`} className={styles.dir}>
              {folderNo(folder)}-{folder}/
              <span className={styles.count}>
                {" "}
                ({docsIn(docs, folder).length})
              </span>
            </Link>
            <ul className={styles.fileList}>
              {docsIn(docs, folder).map((doc) => (
                <li key={doc.id}>
                  <Link
                    href={docPath(doc)}
                    className={styles.file}
                    aria-current={doc.id === current.id ? "page" : undefined}
                  >
                    {fileName(doc)}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * One document, read like a file in a repo: the shared hero with the file's
 * path, a meta line, then the tree, the text and its outline side by side.
 */
export function DocArticle({ doc, docs }: { doc: Doc; docs: Doc[] }) {
  const { html, toc, minutes } = prepareBody(doc.body);
  const path = docPath(doc);

  const byId = new Map(docs.map((d) => [d.id, d]));
  const related = doc.related
    .map((id) => byId.get(id))
    .filter((d): d is Doc => Boolean(d) && d!.id !== doc.id);
  const backlinks = linkedFrom(docs, doc);

  const siblings = docsIn(docs, doc.folder);
  const index = siblings.findIndex((d) => d.id === doc.id);
  const prev = index > 0 ? siblings[index - 1] : undefined;
  const next = index >= 0 ? siblings[index + 1] : undefined;

  const crumbs: Crumb[] = [
    { name: "Docs", path: "/docs" },
    ...(doc.folder
      ? [{ name: doc.folder, path: `/docs/${doc.folder}` }]
      : []),
    { name: doc.title, path },
  ];

  return (
    <div className={`page-shell ${plex.variable} ${shared.page} ${styles.page}`}>
      <JsonLd
        data={docGraph({
          path,
          title: doc.title,
          summary: doc.summary,
          created: doc.created_at,
          updated: doc.updated_at,
          words: plainText(doc.body).split(" ").filter(Boolean).length,
          crumbs,
        })}
      />
      <Rule />
      <Nav active="docs" />

      <main className="page-main">
        <PageHero
          path={
            <DocPath
              parts={[
                { name: "point7.be" },
                { name: "docs", href: "/docs" },
                ...(doc.folder
                  ? [{ name: doc.folder, href: `/docs/${doc.folder}` }]
                  : []),
                { name: fileName(doc) },
              ]}
            />
          }
          word={doc.slug}
          title={doc.title}
          lead={doc.summary || undefined}
          leadClassName={`${plex.className} ${styles.lead}`}
        />

        <div className={`site-container ${styles.layout}`}>
          <aside className={styles.left}>
            <FileTree docs={docs} current={doc} />
          </aside>

          <div className={styles.center}>
            <p className={`label ${styles.meta}`}>
              {doc.folder ? (
                <Link href={`/docs/${doc.folder}`}>{doc.folder}/</Link>
              ) : (
                <Link href="/docs">docs/</Link>
              )}
              <span aria-hidden="true">·</span>
              <span>
                updated{" "}
                <time dateTime={doc.updated_at}>
                  {formatDate(doc.updated_at)}
                </time>
              </span>
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
            </p>

            <article
              className={prose.prose}
              dangerouslySetInnerHTML={{ __html: html }}
            />

            {(related.length > 0 || backlinks.length > 0) && (
              <div className={styles.links}>
                {related.length > 0 && (
                  <section aria-label="Related documents">
                    <DocTree entries={fileRows("related/", related)} />
                  </section>
                )}
                {backlinks.length > 0 && (
                  <section aria-label="Documents linking here">
                    <DocTree entries={fileRows("linked-from/", backlinks)} />
                  </section>
                )}
              </div>
            )}

            {(prev || next) && (
              <nav className={styles.pager} aria-label="In this folder">
                {prev ? (
                  <Link href={docPath(prev)} className={styles.prev}>
                    <span className="label">← prev</span>
                    <span className={styles.pagerName}>{fileName(prev)}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link href={docPath(next)} className={styles.next}>
                    <span className="label">next →</span>
                    <span className={styles.pagerName}>{fileName(next)}</span>
                  </Link>
                )}
              </nav>
            )}
          </div>

          <aside className={styles.right}>
            {toc.length > 0 && (
              <nav className={styles.toc} aria-label="On this page">
                <p className="label">on this page</p>
                <ul>
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`}>{h.text}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
