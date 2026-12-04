import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans } from "next/font/google";
import { absurd, type AbsurdProject } from "@/lib/absurd";
import { glyphs } from "@/lib/glyphs/absurd";
import { ArrowUpRight } from "@/components/ArrowUpRight";
import { Code } from "@/components/Code";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./absurd.module.css";

export const metadata: Metadata = {
  title: "Absurd — Point7",
  description: "Ridiculous projects that don't fit a pitch deck.",
};

// The tagline face, as on the homepage. Loaded on this route only.
const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

function ProjectTile({
  project,
  feature = false,
}: {
  project: AbsurdProject;
  feature?: boolean;
}) {
  return (
    <Link
      className={`${styles.tile} ${feature ? styles.feature : styles.side}`}
      href={`/absurd/${project.slug}`}
    >
      <span className={styles.arrow} aria-hidden="true">
        <ArrowUpRight size={feature ? 28 : 20} />
      </span>
      <Code lines={project.code} className={styles.snippet} />
      <h2 className={styles.name}>{project.name}</h2>
      <p className={`${plex.className} ${styles.description}`}>
        {project.description}
      </p>
      <span className={styles.domain}>{project.domain}</span>
    </Link>
  );
}

export default function AbsurdPage() {
  const [feature, ...sideProjects] = absurd;

  return (
    <div className={`page-shell ${styles.page}`}>
      <Rule />
      <Nav active="absurd" />

      <main className="page-main">
        <section className={`site-container ${styles.hero}`}>
          <h1 className={styles.heading}>
            <span className="sr-only">absurd</span>
            <GlyphTitle glyphs={glyphs} decorative />
          </h1>
          <p className={`${plex.className} ${styles.tagline}`}>
            <span>Projects that don&apos;t fit a pitch deck.</span>{" "}
            <span>No sane person would approve them. They exist anyway.</span>
          </p>
        </section>

        <section className={styles.bento} aria-label="Absurd projects">
          <ProjectTile project={feature} feature />
          {sideProjects.map((project) => (
            <ProjectTile key={project.slug} project={project} />
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
