import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { absurd, getAbsurd } from "@/lib/absurd";
import { shots } from "@/lib/absurd-shots";
import { projectGlyphs } from "@/lib/glyphs/absurd-projects";
import { InlineLinks } from "@/components/InlineLinks";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectBody } from "./ProjectBody";
import styles from "./project.module.css";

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

/**
 * A single absurd project: the shared hero, then the plate, the specs and the
 * story. The page runs light so each project's own colours carry.
 */
export default async function AbsurdProjectPage({
  params,
}: PageProps<"/absurd/[slug]">) {
  const { slug } = await params;
  const project = getAbsurd(slug);
  if (!project) notFound();

  return (
    <div className={`page-shell ${styles.page}`}>
      <Rule />
      <Nav active="absurd" />

      <main className="page-main">
        <PageHero
          path={`point7.be/absurd/${project.slug}`}
          word={project.name}
          glyphs={projectGlyphs[project.slug]}
          title={project.name}
          lead={
            project.heroLead ? (
              <InlineLinks text={project.heroLead} />
            ) : (
              project.description
            )
          }
        />

        <ProjectBody project={project} shot={shots[project.slug]} />
      </main>

      <SiteFooter />
    </div>
  );
}
