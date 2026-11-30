import type { Metadata } from "next";
import Link from "next/link";
import styles from "./absurd.module.css";
import { absurd } from "@/lib/absurd";
import { Code } from "@/components/Code";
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

      <main className={styles.main}>
        <section className={styles.head}>
          <span className={styles.ruleA} data-rule-line aria-hidden="true" />
          <span className={styles.ruleB} data-rule-line aria-hidden="true" />
          <div className={styles.left}>
            <p className={styles.path}>point7.be/absurd</p>
          </div>
          <div className={styles.right}>
            <h1 className={styles.title}>Absurd</h1>
            <p className={styles.tagline}>
              The ridiculous things. Projects that don&apos;t fit a pitch deck,
              that no sane person would approve, and that are created for no
              reason.
            </p>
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
