import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { absurd, getAbsurd } from "@/lib/absurd";
import { projectGlyphs } from "@/lib/glyphs/absurd-projects";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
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

/** Hero only for now; the page content comes later. */
export default async function AbsurdProjectPage({
  params,
}: PageProps<"/absurd/[slug]">) {
  const { slug } = await params;
  const project = getAbsurd(slug);
  if (!project) notFound();

  return (
    <div className="page-shell">
      <Rule />
      <Nav active="absurd" />

      <main className="page-main">
        <PageHero
          path={`point7.be/absurd/${project.slug}`}
          word={project.name}
          glyphs={projectGlyphs[project.slug]}
          lead={project.description}
        />
      </main>

      <Footer />
    </div>
  );
}
