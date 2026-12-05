import type { CSSProperties } from "react";
import Link from "next/link";
import styles from "./MediaPanels.module.css";

export type Shelf = {
  /** Lowercase everywhere on the site. */
  name: string;
  /** The CEFR band as shown on the spine, e.g. "A1 — A2". */
  level: string;
  /** What the show actually is, in three words or fewer. */
  tag: string;
  /** Which of the four levels (1 = A1 … 4 = B2) the show covers. */
  range: [number, number] | null;
  href: string;
};

/**
 * The shelf runs easiest to hardest. It stops at B2 because that is where the
 * teaching stops: the vocabulary is deliberately held at C1 and below, with no
 * word a solo developer would have to look up. BENCHMARK has no level at all.
 */
export const shelves: Shelf[] = [
  {
    name: "story valley",
    level: "A1 — A2",
    tag: "for kids",
    range: [1, 2],
    href: "https://studybrew.co/stories/story-valley",
  },
  {
    name: "story brew",
    level: "B1 — B2",
    tag: "bedtime",
    range: [3, 4],
    href: "https://studybrew.co/stories/bedtime",
  },
  {
    name: "study brew",
    level: "B1 — B2",
    tag: "daily life",
    range: [3, 4],
    href: "https://studybrew.co",
  },
  {
    name: "echo room",
    level: "B2",
    tag: "natural pace",
    range: [4, 4],
    href: "https://www.echoroom.xyz",
  },
  {
    name: "benchmark",
    level: "—",
    tag: "the exception",
    range: null,
    href: "https://open.spotify.com/show/765k4LuyZrS2sYEkXHOZ47",
  },
];

const LEVELS = [1, 2, 3, 4];

/** One of the two media sections, with its command line and hover terminal. */
export type Section = {
  name: string;
  href: string;
  /** The call shown under the name, e.g. `read("notes")`. */
  call: string;
  /** The word inside the call that carries the accent. */
  arg: string;
  /** Terminal lines revealed on hover. The last one is the result line. */
  output: string[];
  description: string;
  meta: string;
};

/**
 * Content and Podcasts are peers, so they get equal columns — unlike /builds,
 * where one product carries the page.
 */
export function MediaPanels({ sections }: { sections: Section[] }) {
  return (
    <section className={styles.field} aria-label="Media sections">
      <div className={`site-container ${styles.panels}`}>
        {sections.map((s) => (
          <Link key={s.name} href={s.href} className={styles.panel}>
            <span className={styles.name}>{s.name}</span>

            <span className={styles.command}>
              &gt; {s.call.slice(0, s.call.indexOf(s.arg))}
              <b>{s.arg}</b>
              {s.call.slice(s.call.indexOf(s.arg) + s.arg.length)}
            </span>

            <span className={styles.output} aria-hidden="true">
              {s.output.map((line, i) => (
                <span
                  key={line}
                  className={i === s.output.length - 1 ? styles.ok : undefined}
                  style={{ "--i": i } as CSSProperties}
                >
                  {line}
                </span>
              ))}
            </span>

            <span className={styles.void} />

            <span className={styles.desc}>{s.description}</span>

            <span className={styles.meta}>
              <span>{s.meta}</span>
              <span className={styles.arrow} aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="M6.5 17.5 17.5 6.5M9 6.5h8.5V15" />
                </svg>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** What sits inside the folder, as spines with a level meter each. */
export function MediaShelf() {
  return (
    <section className={styles.inside} aria-label="Shows">
      <div className="site-container">
        <div className={styles.insideHead}>
          <span className={styles.insideLabel}>inside the folder</span>
          <span className={styles.insideCode}>
            $ ls <b>~/media/shows</b>
          </span>
        </div>

        <div className={styles.spines}>
          {shelves.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className={styles.spine}
            >
              <span className={styles.spineName}>{s.name}</span>
              <span className={styles.spineMeta}>
                {s.level} · {s.tag}
              </span>
              <span className={styles.meter} aria-hidden="true">
                {LEVELS.map((level) => (
                  <i
                    key={level}
                    className={
                      s.range && level >= s.range[0] && level <= s.range[1]
                        ? styles.on
                        : undefined
                    }
                  />
                ))}
              </span>
            </a>
          ))}
        </div>

        <div className={styles.caption}>
          <span className={styles.captionMeta}>five shows</span>
          <p className={styles.captionText}>
            Levels run <b>A1 → B2</b>. The vocabulary stops at C1 on purpose,
            so nobody has to look a word up. <b>benchmark</b> sits outside the
            scale.
          </p>
        </div>
      </div>
    </section>
  );
}
