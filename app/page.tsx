import Link from "next/link";
import styles from "./page.module.css";
import { Rule } from "@/components/Rule";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

/* Guide positions inside the POINT 7 line box (line-height 1), from Geist
   Bold's metrics: baseline 0.855em below the top (hhea 1005 / 295), cap
   height 710 and x-height 536 units above it. */
const GUIDES = [
  { label: "cap height", top: "14.5%" },
  { label: "x-height", top: "31.9%" },
  { label: "baseline", top: "85.5%" },
];

export default function Home() {
  return (
    <div className="page-shell">
      <Rule />
      <Nav />

      <main className="page-main">
        <section className={`site-container ${styles.stage}`} id="top">
          <div className={styles.metric}>
            {GUIDES.map((g) => (
              <span key={g.label} className={styles.guide} style={{ top: g.top }} aria-hidden="true">
                <span className={styles.guideLabel} data-label={g.label} />
              </span>
            ))}
            <h1 className={styles.title}>
              PO<span data-rule="i">I</span>NT <span data-rule="seven">7</span>
            </h1>
          </div>
        </section>

        <section className={`site-container ${styles.intro}`}>
          <h2 className="statement">
            <span className={styles.line}>
              Building internet brands and software.
            </span>{" "}
            <span className={styles.line}>Sometimes the ideas are so absurd</span>{" "}
            <span className={styles.line}>
              they either work or they&apos;re burned toast.
            </span>
          </h2>
        </section>

        <section className={`site-container ${styles.boxes}`}>
          <article className={styles.item} id="studio">
            <div className={styles.box}>
              <div className={`code ${styles.code}`}>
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
                <div className={styles.ctaLine}>
                  <a className={styles.codeCta} href="#studio">
                    &gt; open.studio()
                  </a>
                </div>
              </div>
            </div>
          </article>

          <article className={styles.item} id="media">
            <div className={styles.box}>
              <div className={`code ${styles.code}`}>
                <div>
                  <span className={styles.keyword}>import</span> {"{ readAudio }"}
                </div>
                <div>
                  {"\u00a0"} <span className={styles.keyword}>from</span>{" "}
                  <span className={styles.string}>&quot;@point7/media&quot;</span>
                </div>
                <br />
                <div>
                  <span className={styles.keyword}>const</span> echo ={" "}
                  <span className={styles.keyword}>await</span>
                </div>
                <div>
                  {"\u00a0"} readAudio(
                  <span className={styles.string}>&quot;echo-room-05.wav&quot;</span>)
                </div>
                <br />
                <div>
                  echo.duration <span className={styles.comment}>{"// 08:04"}</span>
                </div>
                <div>
                  echo.level <span className={styles.comment}>{"// B2"}</span>
                </div>
                <div className={styles.ctaLine}>
                  <a className={styles.codeCta} href="#media">
                    play
                  </a>
                  (<span className={styles.string}>&quot;echo-room&quot;</span>)
                </div>
              </div>
            </div>
          </article>

          <article className={styles.item} id="software">
            <div className={styles.box}>
              <div className={`code ${styles.code}`}>
                <div>
                  <span className={styles.keyword}>import</span> {"{ Point7 }"}{" "}
                  <span className={styles.keyword}>from</span>
                </div>
                <div>
                  {"\u00a0"} <span className={styles.string}>&quot;@point7/sdk&quot;</span>
                </div>
                <br />
                <div>
                  <span className={styles.keyword}>await using</span> studio =
                </div>
                <div>
                  {"\u00a0"} <span className={styles.keyword}>await</span> Point7.
                  <span className={styles.keyword}>create</span>()
                  <span className={styles.cursor} />
                </div>
                <div className={styles.ctaLine}>
                  <a className={styles.codeCta} href="#software">
                    read
                  </a>
                  (<span className={styles.string}>&quot;@point7/docs&quot;</span>)
                </div>
              </div>
            </div>
          </article>

          <article className={styles.item} id="experiments">
            <div className={styles.box}>
              <div className={`code ${styles.code}`}>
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
                  {"\u00a0"} animation: <span className={styles.string}>drift</span>
                </div>
                <div>{"\u00a0\u00a0"} 8s infinite;</div>
                <div>{"}"}</div>
                <br />
                <div>
                  <span className={styles.keyword}>@keyframes</span> drift {"{"}
                </div>
                <div className={styles.comment}>{"\u00a0 /* make it move */"}</div>
                <div>{"}"}</div>
                <div className={styles.ctaLine}>
                  <Link className={styles.codeCta} href="/absurd">
                    git checkout absurdity
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </section>

        <section className={`site-container ${styles.contact}`}>
          <p className="lead">Serious proposals and bad ideas both welcome.</p>
          <a className="link-lg email" href="mailto:p@point7.be">
            p@point7.be
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
