import Link from "next/link";
import { Mark } from "@/components/Mark";
import styles from "./SiteFooter.module.css";

/**
 * The clean two-column footer used on the homepage and /absurd. Theme colours
 * come from the page root; the divider falls back to the homepage hairline.
 */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`site-container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.about}>
            <Link className={styles.mark} href="/" aria-label="Point 7 home">
              <Mark size={32} />
            </Link>
            <p>
              Independent software, educational media, and internet
              experiments. Built from Taiwan with Belgian roots.
            </p>
          </div>

          <nav className={styles.site} aria-label="Footer">
            <span className={styles.siteLabel}>{"// site"}</span>
            <div className={styles.col}>
              <Link href="/">home</Link>
              <Link href="/about">about</Link>
              <Link href="/#docs">docs</Link>
              <Link href="/contact">contact</Link>
            </div>
            <div className={styles.col}>
              <Link href="/media">media</Link>
              <Link href="/media/content">content</Link>
              <Link href="/media/podcasts">podcasts</Link>
              <Link href="/absurd">absurd</Link>
              <Link href="/builds">builds</Link>
            </div>
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© 2026 Point 7 · point7.be</span>
          <span className={styles.places}>
            🇧🇪 🇬🇧 🇹🇼 TAICHUNG · LONDON
          </span>
        </div>
      </div>
    </footer>
  );
}
