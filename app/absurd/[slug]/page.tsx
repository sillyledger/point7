import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { absurd, getAbsurd } from "@/lib/absurd";
import type { GlyphWord } from "@/lib/glyphs/types";
import { glyphs as sourtoast } from "@/lib/glyphs/sourtoast";
import { glyphs as randomFacts } from "@/lib/glyphs/random-facts";
import { glyphs as stupidHit } from "@/lib/glyphs/stupid-hit";
import { Code } from "@/components/Code";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";

/** Hero glyphs per project (npm run glyphs -- "<name in lowercase>"). A
 *  project without glyph data falls back to live `display` text. */
const heroGlyphs: Record<string, GlyphWord> = {
  sourtoast,
  "random-facts": randomFacts,
  "stupid-hit": stupidHit,
};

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
    <div className="page-shell">
      <Rule />
      <Nav active="absurd" />

      <main className="page-main">
        <PageHero
          path={`point7.be/absurd/${project.slug}`}
          word={project.name}
          glyphs={heroGlyphs[project.slug]}
          lead={project.description}
        />

        <section className="site-container section zones">
          <p className="label zone-a">01 / project</p>
          <div className="zone-b-only">
            <p className="body">
              <a
                className="link"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open {project.domain} ↗
              </a>
            </p>
            <p className="body" style={{ marginTop: 16 }}>
              <Link className="link" href="/absurd">
                ← All absurd projects
              </Link>
            </p>
          </div>
          <div className="zone-c">
            <Code lines={project.code} className="code code-panel" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
