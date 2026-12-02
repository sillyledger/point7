import styles from "./Rule.module.css";

/**
 * The two full-height vertical lines. Positions come only from --rule-1 and
 * --rule-2 (globals.css), measured against the shared container, so they sit
 * at the same x on every page. Hidden under 860px. The parent must be
 * position: relative.
 */
export function Rule() {
  return (
    <div className={styles.rules} aria-hidden="true">
      <div className={`site-container ${styles.track}`}>
        <span className={`${styles.line} ${styles.one}`} />
        <span className={`${styles.line} ${styles.two}`} />
      </div>
    </div>
  );
}
