import type { Metadata } from "next";
import Link from "next/link";
import styles from "./absurd.module.css";
import { absurd } from "@/lib/absurd";
import { Code } from "@/components/Code";
import { GlyphTitle } from "@/components/GlyphTitle";
import { glyphs } from "@/lib/glyphs/absurd";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";

export const metadata: Metadata = {
  title: "Absurd — Point7",
  description: "Ridiculous projects that don't fit a pitch deck.",
};

export default function AbsurdPage() {
  return (
    <div className={styles.page}>
      <Rule />
      <Nav active="absurd" />

      <main className={`site-container ${styles.main}`}>
        <section className={styles.hero}>
          <h1 className={styles.glyphHeading}>
            {/* Index 2: the "s" is in construction mode by default. */}
            <GlyphTitle glyphs={glyphs} construct={2} />
          </h1>

          <div className={`${styles.head} ${styles.heroRow}`}>
            <div className={styles.left}>
              <p className={styles.path}>point7.be/absurd</p>
            </div>
            <div className={styles.right}>
              <p className={`${styles.tagline} ${styles.heroTagline}`}>
                The ridiculous things. Projects that don&apos;t fit a pitch
                deck, that no sane person would approve, and that are created
                for no reason.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.grid}>
          {absurd.map((project) => (
            <Link
              key={project.slug}
              href={`/absurd/${project.slug}`}
              className={styles.card}
            >
              <Code lines={project.code} className={styles.code} />
              <h3 className={styles.name}>{project.name}</h3>
              <p className={styles.description}>{project.description}</p>
              <div className={styles.meta}>
                <span className={styles.domain}>{project.domain}</span>
                <span className={styles.cta}>
                  details <span className={styles.arrow}>→</span>
                </span>
              </div>
            </Link>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
