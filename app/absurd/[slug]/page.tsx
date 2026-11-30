import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../absurd.module.css";
import { absurd, getAbsurd } from "@/lib/absurd";
import { Code } from "@/components/Code";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";

export function generateStaticParams() {
  return absurd.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/absurd/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getAbsurd(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Point7`,
    description: project.description,
  };
}

export default async function AbsurdProjectPage({
  params,
}: PageProps<"/absurd/[slug]">) {
  const { slug } = await params;
  const project = getAbsurd(slug);
  if (!project) notFound();

  return (
    <div className={styles.page}>
      <Rule />
      <Nav active="absurd" />

      <main className={styles.main}>
        <section className={styles.head}>
          <span className={styles.ruleA} data-rule-line aria-hidden="true" />
          <span className={styles.ruleB} data-rule-line aria-hidden="true" />
          <div className={styles.left}>
            <p className={styles.path}>point7.be/absurd/{project.slug}</p>
            <Link className={styles.back} href="/absurd">
              ← absurd
            </Link>
          </div>
          <div className={styles.right}>
            <h1 className={styles.title}>{project.name}</h1>
            <p className={styles.tagline}>{project.description}</p>

            <div className={styles.panel}>
              <Code lines={project.code} className={styles.code} />
              <div className={styles.meta}>
                <a
                  className={styles.cta}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  open(&quot;{project.domain}&quot;){" "}
                  <span className={styles.arrow}>→</span>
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
