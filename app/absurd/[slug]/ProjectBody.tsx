import Image from "next/image";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import type { AbsurdProject } from "@/lib/absurd";
import styles from "./ProjectBody.module.css";

const INLINE_LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

/** Story copy uses [label](url) inline; only http(s) links are rendered. */
function storyNodes(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INLINE_LINK)) {
    const at = match.index ?? 0;
    if (at > cursor) nodes.push(text.slice(cursor, at));

    const label = match[1];
    const href = match[2];
    const external = !href.startsWith("https://point7.be/");
    nodes.push(
      <a
        key={`${label}-${at}`}
        href={href}
        className="link"
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {label}
      </a>,
    );
    cursor = at + match[0].length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

/**
 * The body of an /absurd project page, identical for every project: a plate
 * with a real screenshot, three spec rows, then a short story. Everything is
 * driven by the project record, so a new project is data only.
 *
 * The page runs light — paper field, ink text — because the screenshots keep
 * their own palettes and read better against a neutral one.
 */
export function ProjectBody({
  project,
  shot,
}: {
  project: AbsurdProject;
  shot?: { src: StaticImageData; alt: string };
}) {
  return (
    <>
      {shot && (
        <section className={`site-container ${styles.plate}`}>
          <div className={styles.frame}>
            <div className={styles.chrome}>
              <span className={styles.chromeDomain}>{project.domain}</span>
              <a
                className={styles.chromeOpen}
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                open the site
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M6.5 17.5 17.5 6.5M9 6.5h8.5V15" />
                </svg>
              </a>
            </div>
            <Image
              className={styles.shot}
              src={shot.src}
              alt={shot.alt}
              sizes="(max-width: 860px) 90vw, 1100px"
              placeholder="blur"
            />
          </div>
          <p className={styles.plateNote}>
            <span>{project.domain} — captured December 2026</span>
            <span>1440 × 900</span>
          </p>
        </section>
      )}

      <section className={`site-container ${styles.specs}`} aria-label="Project notes">
        <div className={styles.specRow}>
          <span className={styles.specLabel}>build time</span>
          <span className={styles.specValue}>{project.buildTime}</span>
        </div>
        <div className={styles.specRow}>
          <span className={styles.specLabel}>built with</span>
          <span className={styles.specValue}>{project.builtWith}</span>
        </div>
        <div className={styles.specRow}>
          <span className={styles.specLabel}>purpose</span>
          <span className={styles.specValue}>{project.purpose}</span>
        </div>
      </section>

      <section className={`site-container ${styles.story}`}>
        <div className="zones">
          <div className="zone-b">
            {project.story.map((para) => (
              <p key={para.slice(0, 24)}>{storyNodes(para)}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
