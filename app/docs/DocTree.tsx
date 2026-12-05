import Link from "next/link";
import styles from "./DocTree.module.css";

export type TreeEntry = {
  no: string;
  glyph?: string;
  name: string;
  root?: boolean;
  readme?: boolean;
  folder?: boolean;
  /** Only folder indexes have a destination so far; documents come later. */
  href?: string;
};

/** The same tree on every docs index. Entries without an href are inert. */
export function DocTree({
  entries,
  command,
}: {
  entries: TreeEntry[];
  command: string;
}) {
  return (
    <div className={styles.column}>
      <div className={styles.tree} aria-label="Document tree">
        <div className={styles.gutter} aria-hidden="true" />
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
              </span>
            </>
          );
          const className = [
            styles.line,
            entry.root ? styles.root : "",
            entry.href ? styles.link : "",
          ]
            .filter(Boolean)
            .join(" ");

          return entry.href ? (
            <Link key={entry.no} href={entry.href} className={className}>
              {label}
            </Link>
          ) : (
            <div key={entry.no} className={className}>
              {label}
            </div>
          );
        })}
      </div>

      <p className={styles.prompt}>
        <span>$</span> {command}
        <i className={styles.cursor} aria-hidden="true" />
      </p>
    </div>
  );
}
