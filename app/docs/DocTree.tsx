import Link from "next/link";
import styles from "./DocTree.module.css";

export type TreeEntry = {
  no: string;
  glyph?: string;
  name: string;
  root?: boolean;
  readme?: boolean;
  folder?: boolean;
  /** Entries without a destination (empty folders) are inert. */
  href?: string;
  /** One line under the name: a document's summary. */
  summary?: string;
  /** Published docs in a folder, shown after its name. */
  count?: number;
  /** The page being read. */
  current?: boolean;
};

/** The same tree on every docs index and under every document. */
export function DocTree({
  entries,
  command,
}: {
  entries: TreeEntry[];
  /** The prompt line under the tree; left out when not set. */
  command?: string;
}) {
  return (
    <div className={styles.column}>
      <div className={styles.tree} aria-label="Document tree">
        {entries.map((entry) => {
          const label = (
            <>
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
                {entry.count !== undefined && (
                  <span className={styles.count}> ({entry.count})</span>
                )}
                {entry.summary && (
                  <span className={styles.summary}>{entry.summary}</span>
                )}
              </span>
            </>
          );
          const className = [
            styles.line,
            entry.root ? styles.root : "",
            entry.href ? styles.link : "",
            entry.summary ? styles.hasSummary : "",
            entry.current ? styles.current : "",
          ]
            .filter(Boolean)
            .join(" ");

          return entry.href ? (
            <Link
              key={entry.no}
              href={entry.href}
              className={className}
              aria-current={entry.current ? "page" : undefined}
            >
              {label}
            </Link>
          ) : (
            <div key={entry.no} className={className}>
              {label}
            </div>
          );
        })}
      </div>

      {command && (
        <p className={styles.prompt}>
          <span>$</span> {command}
          <i className={styles.cursor} aria-hidden="true" />
        </p>
      )}
    </div>
  );
}
