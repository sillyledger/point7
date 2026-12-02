import type { Metadata } from "next";
import Link from "next/link";
import styles from "./absurd.module.css";
import { absurd } from "@/lib/absurd";
import { glyphs } from "@/lib/glyphs/absurd";
import { Code } from "@/components/Code";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";

export const metadata: Metadata = {
  title: "Absurd — Point7",
  description: "Ridiculous projects that don't fit a pitch deck.",
};

export default function AbsurdPage() {
  return (
    <div className="page-shell">
      <Rule />
      <Nav active="absurd" />

      <main className="page-main">
        <PageHero
          path="point7.be/absurd"
          word="absurd"
          glyphs={glyphs}
          lead="The ridiculous things. Projects that don't fit a pitch deck, that no sane person would approve, and that are created for no reason."
        />

        <section className="site-container section">
          <ul className="card-grid">
            {absurd.map((project) => (
              <li key={project.slug}>
                <Link href={`/absurd/${project.slug}`} className={styles.card}>
                  <Code lines={project.code} className={styles.snippet} />
                  <h3 className={`h3 ${styles.name}`}>{project.name}</h3>
                  <p className={`small ${styles.description}`}>
                    {project.description}
                  </p>
                  <span className={styles.meta}>
                    <span className="label">{project.domain}</span>
                    <span className={styles.details}>details →</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}
