import styles from "./page.module.css";
import { SiteNav } from "@/components/SiteNav";

export const metadata = {
  title: "Contact — Point7",
  description: "Contact Point7. p@point7.be",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.grid} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <SiteNav />
      <main className={styles.main}>
        <div>
          <h1 className={styles.headline}>
            Say
            <br />
            hello.
          </h1>
        </div>
        <div className={styles.right}>
          <a className={styles.mail} href="mailto:p@point7.be">
            p@point7.be
          </a>
        </div>
      </main>
      <footer className={styles.footer}>
        <span>© 2026 Point7</span>
      </footer>
    </div>
  );
}
