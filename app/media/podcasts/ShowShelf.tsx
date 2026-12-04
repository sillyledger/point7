"use client";

import { useState } from "react";
import styles from "./podcasts.module.css";

export type Show = {
  /** As set on the page: the site is lowercase everywhere. */
  name: string;
  /** The show's own casing, for the structured data only. */
  proper?: string;
  href: string;
  /** Level as shown above the spine, e.g. "A1 — A2". */
  level: string;
  /** One-word descriptor under the floor line. */
  tag: string;
  /** Which of the four levels (1 = A1 … 4 = B2) the show covers. */
  range: [number, number] | null;
  /**
   * The vertical mono line beside the name. `{hl}…{/hl}` marks the word that
   * carries the accent — the part that says what the show actually is.
   */
  code: string;
  description: string;
  exception?: boolean;
};

const LEVELS = [1, 2, 3, 4];

/** Split a command on its {hl}…{/hl} accent markers. */
function accent(code: string) {
  const m = code.match(/^(.*?)\{hl\}(.*?)\{\/hl\}(.*)$/);
  if (!m) return [code, null, ""] as const;
  return [m[1], m[2], m[3]] as const;
}

/**
 * The five shows as spines standing on a shelf. The caption underneath
 * reports the hovered or focused show; with nothing active it shows the intro.
 * On narrow screens the spines lie down and each one carries its description
 * inline, since there is no hover to reveal it.
 */
export function ShowShelf({
  shows,
  intro,
  plex,
}: {
  shows: Show[];
  intro: string;
  plex: string;
}) {
  const [active, setActive] = useState<Show | null>(null);

  const meta = active
    ? active.exception
      ? "no level · the exception"
      : `${active.level} · ${active.tag}`
    : "five shows";

  return (
    <section className={styles.shelf} aria-label="Podcast shows">
      <div className={`site-container ${styles.grid}`}>
        {shows.map((show) => (
          <a
            key={show.name}
            href={show.href}
            target="_blank"
            rel="noreferrer"
            className={
              show.exception ? `${styles.spine} ${styles.exception}` : styles.spine
            }
            onMouseEnter={() => setActive(show)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(show)}
            onBlur={() => setActive(null)}
          >
            <span className={styles.head}>
              <span className={styles.meter} aria-hidden="true">
                {LEVELS.map((level) => (
                  <i
                    key={level}
                    className={
                      show.range && level >= show.range[0] && level <= show.range[1]
                        ? styles.on
                        : undefined
                    }
                  />
                ))}
              </span>
              <span className={styles.level}>{show.level}</span>
            </span>

            <span className={styles.body}>
              <span className={styles.name}>{show.name}</span>
              <CodeLine code={show.code} />
            </span>

            <span className={`${plex} ${styles.desc}`}>{show.description}</span>

            <span className={styles.foot}>
              <span className={styles.tag}>{show.tag}</span>
              <span className={styles.arrow} aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M6.5 17.5 17.5 6.5M9 6.5h8.5V15" />
                </svg>
              </span>
            </span>
          </a>
        ))}
      </div>

      <div className={styles.caption}>
        <div className={`site-container ${styles.captionInner}`}>
          <span className={styles.captionMeta}>{meta}</span>
          <p className={`${plex} ${styles.captionText}`}>
            {active ? active.description : intro}
          </p>
        </div>
      </div>
    </section>
  );
}

/** The mono line that runs up the spine beside the name. */
function CodeLine({ code }: { code: string }) {
  const [before, hit, after] = accent(code);

  return (
    <span className={styles.code} aria-hidden="true">
      {before}
      {hit ? <b>{hit}</b> : null}
      {after}
    </span>
  );
}
