import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.vrule} aria-hidden="true" />

      <header className={styles.header}>
        <span className={styles.mark} aria-label="Point 7" />
        <nav className={styles.tabs} aria-label="Sections">
          <a className={styles.tabOn} href="#studio">
            Studio
          </a>
          <a href="#media">Media</a>
          <a href="#software">Software</a>
          <a href="#experiments">Experiments</a>
        </nav>
        <a className={styles.contact} href="mailto:p@point7.be">
          p@point7.be ↗
        </a>
      </header>

      <section className={styles.stage} id="top">
        <div className={styles.type}>
          <div className={styles.metric}>
            <span className={`${styles.guide} ${styles.g1}`} />
            <span className={`${styles.guide} ${styles.g2}`} />
            <span className={`${styles.guide} ${styles.g3}`} />
            <span className={`${styles.guide} ${styles.g4}`} />
            <h1>POINT 7</h1>
          </div>
        </div>
      </section>

      <section className={styles.intro}>
        <h2>The open source coding agent</h2>
        <p>
          Start with free models or bring any of 200+ providers. OpenCode works
          on your machine, and you can use it from your desktop, the terminal,
          your phone or your own code.
        </p>
      </section>

      <section className={styles.boxes}>
        <article className={styles.box} id="studio">
          <div className={styles.visual}>
            <div className={styles.code}>
              <div>
                <span className={styles.prompt}>$</span> mkdir point7
              </div>
              <div>
                <span className={styles.prompt}>$</span> cd point7
              </div>
              <div>
                <span className={styles.prompt}>$</span> point7 init --studio
              </div>
              <div className={styles.comment}>✓ workspace ready</div>
              <div>
                <span className={styles.prompt}>$</span>{" "}
                <span className={styles.cursor} />
              </div>
            </div>
          </div>
          <div className={styles.meta}>
            <span className={styles.num}>[01]</span>
            <h3>Studio</h3>
            <p>Internet brands, made slowly and by hand.</p>
            <a className={styles.button} href="#studio">
              Open terminal ↗
            </a>
          </div>
        </article>

        <article className={styles.box} id="media">
          <div className={styles.visual}>
            <div className={styles.code}>
              <div>
                <span className={styles.keyword}>import</span> {"{ readAudio }"}{" "}
                <span className={styles.keyword}>from</span>
              </div>
              <div>{"\u00a0"} <span className={styles.string}>&quot;@point7/media&quot;</span></div>
              <br />
              <div>
                <span className={styles.keyword}>const</span> echo ={" "}
                <span className={styles.keyword}>await</span> readAudio(
              </div>
              <div>{"\u00a0"} <span className={styles.string}>&quot;echo-room-05.wav&quot;</span>)</div>
              <br />
              <div>
                echo.duration <span className={styles.comment}>// 08:04</span>
              </div>
              <div>
                echo.level <span className={styles.comment}>// B2</span>
              </div>
            </div>
          </div>
          <div className={styles.meta}>
            <span className={styles.num}>[02]</span>
            <h3>Media</h3>
            <p>Podcasts, shows and the written word.</p>
            <a className={styles.button} href="#media">
              Open audio ↗
            </a>
          </div>
        </article>

        <article className={styles.box} id="software">
          <div className={styles.visual}>
            <div className={styles.code}>
              <div>
                <span className={styles.keyword}>import</span> {"{ Point7 }"}{" "}
                <span className={styles.keyword}>from</span>
              </div>
              <div>{"\u00a0"} <span className={styles.string}>&quot;@point7/sdk&quot;</span></div>
              <br />
              <div>
                <span className={styles.keyword}>await using</span> studio =
              </div>
              <div>
                {"\u00a0"} <span className={styles.keyword}>await</span> Point7.
                <span className={styles.keyword}>create</span>()<span className={styles.cursor} />
              </div>
            </div>
          </div>
          <div className={styles.meta}>
            <span className={styles.num}>[03]</span>
            <h3>Software</h3>
            <p>Tools and systems for everything we build.</p>
            <a className={styles.button} href="#software">
              Read docs ↗
            </a>
          </div>
        </article>

        <article className={styles.box} id="experiments">
          <div className={styles.visual}>
            <div className={styles.code}>
              <div>
                <span className={styles.keyword}>.experiment</span> {"{"}
              </div>
              <div>
                {"\u00a0"} display: <span className={styles.string}>grid</span>;
              </div>
              <div>
                {"\u00a0"} place-items: <span className={styles.string}>center</span>;
              </div>
              <div>
                {"\u00a0"} animation: <span className={styles.string}>drift</span> 8s infinite;
              </div>
              <div>{"}"}</div>
              <br />
              <div>
                <span className={styles.keyword}>@keyframes</span> drift {"{"}
              </div>
              <div className={styles.comment}>{"\u00a0"} /* make it move */</div>
              <div>{"}"}</div>
            </div>
          </div>
          <div className={styles.meta}>
            <span className={styles.num}>[04]</span>
            <h3>Experiments</h3>
            <p>Some of it unhinged. All of it ours.</p>
            <a className={styles.button} href="#experiments">
              View CSS ↗
            </a>
          </div>
        </article>
      </section>

      <footer className={styles.footer}>
        <span>© 2026 Point 7</span>
        <span>Experimental, founder led.</span>
      </footer>
    </div>
  );
}
