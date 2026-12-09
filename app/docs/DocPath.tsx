import { Fragment } from "react";
import Link from "next/link";
import styles from "./DocPath.module.css";

/**
 * The mono path label (point7.be/docs/…), with the parent parts as links.
 * A part without `href` (the domain, the page itself) stays plain text.
 */
export function DocPath({
  parts,
}: {
  parts: { name: string; href?: string }[];
}) {
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && "/"}
          {part.href ? (
            <Link href={part.href} className={styles.link}>
              {part.name}
            </Link>
          ) : (
            part.name
          )}
        </Fragment>
      ))}
    </>
  );
}
