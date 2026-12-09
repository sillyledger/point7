import type { ReactNode } from "react";
import type { GlyphWord } from "@/lib/glyphs/types";
import { GlyphTitle } from "@/components/GlyphTitle";
import styles from "./PageHero.module.css";

/**
 * The subpage hero, identical on every page: a mono path label, 24px, the
 * page word in `display` size from the container's left edge, then the lead
 * in zone B, 32px below the word.
 *
 * `title` is a visually hidden h1 text; when it's set the word is
 * decorative. Without glyph data the word falls back to live `display` text.
 */
export function PageHero({
  path,
  word,
  glyphs,
  title,
  lead,
  leadClassName = "lead",
}: {
  /** Plain text, or a node with linked parts. */
  path: ReactNode;
  word: string;
  glyphs?: GlyphWord;
  title?: string;
  lead?: ReactNode;
  /** Replaces the global `lead` class, for pages that set their own face. */
  leadClassName?: string;
}) {
  return (
    <section className={`site-container ${styles.hero}`}>
      <p className="label">{path}</p>
      <h1 className={styles.heading}>
        {title && <span className="sr-only">{title}</span>}
        {glyphs ? (
          <GlyphTitle glyphs={glyphs} decorative={Boolean(title)} />
        ) : (
          <span className="display" aria-hidden={title ? true : undefined}>
            {word.toLowerCase()}
          </span>
        )}
      </h1>
      {lead && (
        <div className={`zones ${styles.leadRow}`}>
          <div className="zone-b">
            <p className={leadClassName}>{lead}</p>
          </div>
        </div>
      )}
    </section>
  );
}
