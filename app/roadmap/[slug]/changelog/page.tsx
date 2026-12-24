import type { Metadata } from "next";
import { notFound } from "next/navigation";
import docs from "../../../docs/shared.module.css";
import { plex } from "../../../docs/fonts";
import { DocPath } from "../../../docs/DocPath";
import styles from "../../roadmap.module.css";
import { CardList } from "../../CardList";
import { glyphs } from "@/lib/glyphs/changelog";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { byMonth, getRoadmaps, shipped } from "@/lib/roadmaps";

const SITE = "https://point7.be";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getRoadmaps())
    .filter((roadmap) => shipped(roadmap).length > 0)
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/roadmap/[slug]/changelog">): Promise<Metadata> {
  const { slug } = await params;
  const roadmap = (await getRoadmaps()).find((r) => r.slug === slug);
  if (!roadmap) return {};
  const url = `${SITE}/roadmap/${slug}/changelog`;
  const title = `${roadmap.name} changelog · Point7`;
  const description = `Everything shipped for ${roadmap.name}, newest first.`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, siteName: "Point7" },
    twitter: { card: "summary", title, description },
  };
}

export default async function ChangelogPage({
  params,
}: PageProps<"/roadmap/[slug]/changelog">) {
  const { slug } = await params;
  const roadmap = (await getRoadmaps()).find((r) => r.slug === slug);
  const done = roadmap ? shipped(roadmap) : [];
  if (!roadmap || done.length === 0) notFound();

  return (
    <div className={`page-shell ${plex.variable} ${docs.page}`}>
      <Rule />
      <Nav active="builds" />

      <main className="page-main">
        <PageHero
          path={
            <DocPath
              parts={[
                { name: "point7.be" },
                { name: "roadmap", href: "/roadmap" },
                { name: slug, href: `/roadmap/${slug}` },
                { name: "changelog" },
              ]}
            />
          }
          word="changelog"
          glyphs={glyphs}
          title={`${roadmap.name} changelog`}
          lead={`Everything shipped for ${roadmap.name}, newest first.`}
          leadClassName={`${plex.className} ${styles.lead}`}
        />

        <div className={`site-container ${styles.sections}`}>
          {byMonth(done).map(([month, cards]) => (
            <section key={month} className={styles.section}>
              <h2 className="h3">{month}</h2>
              <CardList cards={cards} />
            </section>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
