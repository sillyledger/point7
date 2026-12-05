import Link from "next/link";
import styles from "./Footer.module.css";
import { Mark } from "@/components/Mark";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`site-container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.about}>
            <Link className={styles.mark} href="/" aria-label="Point 7 home">
              <Mark size={28} />
            </Link>
            <p className={styles.blurb}>
              One founder, one portfolio. Internet brands and software, built
              from Taiwan with Belgian roots.
            </p>
          </div>

          <div className={styles.cols}>
            <div className={styles.group}>
              <span className={styles.label}>{"// site"}</span>
              <div className={styles.pair}>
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
              </div>
            </div>
            <div className={styles.group}>
              <span className={styles.label}>{"// elsewhere"}</span>
              <a href="https://pieterborremans.com">pieterborremans.com</a>
              <a href="mailto:p@point7.be">p@point7.be</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>©︎ 2026 Point7 · point7.be</span>
          <span className={styles.places}>🇧🇪 🇬🇧 🇹🇼 TAICHUNG · LONDON</span>
        </div>
      </div>
    </footer>
  );
}
