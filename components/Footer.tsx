import Link from "next/link";
import styles from "./Footer.module.css";
import { Mark } from "@/components/Mark";

// 12-pointed white sun for the Taiwan canton (centre 6,4 in a 24×16 flag).
const sun = Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 === 0 ? 3.1 : 1.75;
  const a = (Math.PI / 12) * i - Math.PI / 2;
  return `${(6 + r * Math.cos(a)).toFixed(2)},${(4 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

function Belgium() {
  return (
    <span className={styles.flag} role="img" aria-label="Belgium">
      <svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true">
        <rect width="8" height="16" fill="#000000" />
        <rect x="8" width="8" height="16" fill="#FDDA24" />
        <rect x="16" width="8" height="16" fill="#EF3340" />
      </svg>
    </span>
  );
}

function Taiwan() {
  return (
    <span className={styles.flag} role="img" aria-label="Taiwan">
      <svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true">
        <rect width="24" height="16" fill="#FE0000" />
        <rect width="12" height="8" fill="#000095" />
        <polygon points={sun} fill="#ffffff" />
        <circle cx="6" cy="4" r="1.6" fill="#000095" />
        <circle cx="6" cy="4" r="1.3" fill="#ffffff" />
      </svg>
    </span>
  );
}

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
            <div className={styles.col}>
              <span className={styles.heading}>{"// site"}</span>
              <Link href="/media">media</Link>
              <Link href="/absurd">absurd</Link>
              <Link href="/contact">contact</Link>
            </div>
            <div className={styles.col}>
              <span className={styles.heading}>{"// elsewhere"}</span>
              <a href="https://pieterborremans.com">pieterborremans.com</a>
              <a href="mailto:p@point7.be">p@point7.be</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>© 2026 Point7 · point7.be</span>
          <span className={styles.flags}>
            <Belgium />
            <Taiwan />
          </span>
        </div>
      </div>
    </footer>
  );
}
