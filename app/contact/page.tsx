import styles from "./page.module.css";
import { glyphs } from "@/lib/glyphs/contact";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";

export const metadata = {
  title: "Contact — Point 7",
  description: "Contact Point 7. p@point7.be",
};

export default function ContactPage() {
  return (
    <div className="page-shell">
      <Rule />
      <Nav active="contact" />

      <main className="page-main">
        <PageHero
          path="point7.be/contact"
          word="contact"
          glyphs={glyphs}
          lead="Serious proposals and bad ideas both welcome."
        />

        <section className="site-container section zones">
          <p className="label zone-a">01 / write</p>
          <div className="zone-b">
            <a className="link-lg email" href="mailto:p@point7.be">
              p@point7.be
            </a>
          </div>
        </section>

        <section className="site-container section zones">
          <p className="label zone-a">02 / details</p>
          <div className="zone-b">
            <div className="code code-panel">
              <div>$ point7 contact</div>
              <div className={styles.gap}>
                &gt; serious proposals and bad ideas both welcome.
              </div>
              <dl className={styles.facts}>
                <dt>email</dt>
                <dd>
                  <a className={styles.termLink} href="mailto:p@point7.be">
                    p@point7.be
                  </a>
                </dd>
                <dt>based</dt>
                <dd>Taiwan, but my stomach still thinks Belgian</dd>
                <dt>languages</dt>
                <dd>Dutch, French, English and some half-baked Traditional Chinese</dd>
              </dl>
              <div className={styles.gap}>
                <a className={styles.termLink} href="mailto:p@point7.be">
                  &gt; write(&quot;p@point7.be&quot;)
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
