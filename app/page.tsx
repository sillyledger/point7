import styles from "./page.module.css";
import { SiteNav } from "@/components/SiteNav";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.grid} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className={styles.maps} aria-hidden="true">
        <div className={styles.be} />
        <div className={styles.tw} />
      </div>

      <SiteNav />

      <main className={styles.hero} id="top">
        <h1 className={styles.headline}>experimental, founder led.</h1>
        <div className={styles.row}>
          <a className={styles.email} href="mailto:pb@point7.be">
            pb@point7.be
          </a>
          <a className={styles.about} href="#about">
            About
          </a>
        </div>
      </main>
    </div>
  );
}
