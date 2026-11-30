import styles from "./page.module.css";

export const metadata = {
  title: "Contact — Point 7",
  description: "Contact Point 7. p@point7.be",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.mark} aria-label="Point 7" />
        <nav className={styles.tabs} aria-label="Sections">
          <a href="/#studio">Studio</a>
          <a href="/#media">Media</a>
          <a href="/#software">Software</a>
          <a href="/#experiments">Experiments</a>
        </nav>
        <a className={styles.pill} href="mailto:p@point7.be">
          p@point7.be
        </a>
      </header>

      <main className={styles.main}>
        <div className={styles.term}>
          <div>
            <span className={styles.cmd}>$ point7 contact</span>
          </div>
          <div className={styles.qa}>
            &gt; serious proposals and bad ideas both welcome.
          </div>
          <br />
          <div>
            <span className={styles.label}>email</span>
            {"\u00a0\u00a0\u00a0\u00a0"}
            <a className={styles.mail} href="mailto:p@point7.be">
              p@point7.be
            </a>
          </div>
          <div>
            <span className={styles.label}>based</span>
            {"\u00a0\u00a0\u00a0\u00a0"}
            <span className={styles.value}>
              Taiwan, but my stomach still thinks Belgian
            </span>
          </div>
          <div>
            <span className={styles.label}>languages</span>{" "}
            <span className={styles.value}>
              Dutch, French, English and some half-baked Traditional Chinese
            </span>
          </div>
          <br />
          <div>
            <a className={styles.cta} href="mailto:p@point7.be">
              &gt; write(&quot;p@point7.be&quot;)
            </a>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>© 2026 Point 7</span>
        <span>Experimental, founder led.</span>
      </footer>
    </div>
  );
}
