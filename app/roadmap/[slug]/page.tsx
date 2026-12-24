import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import docs from "../../docs/shared.module.css";
import { plex } from "../../docs/fonts";
import { DocPath } from "../../docs/DocPath";
import styles from "../roadmap.module.css";
import { CardList } from "../CardList";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { getRoadmaps, shipped, type Status } from "@/lib/roadmaps";

const SITE = "https://point7.be";

const OPEN: { status: Status; title: string }[] = [
  { status: "in-progress", title: "In progress" },
  { status: "in-review", title: "In review" },
  { status: "planned", title: "Planned" },
];

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getRoadmaps()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/roadmap/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const roadmap = (await getRoadmaps()).find((r) => r.slug === slug);
  if (!roadmap) return {};
  const url = `${SITE}/roadmap/${slug}`;
  const title = `${roadmap.name} roadmap · Point7`;
  const description = `What's in progress, planned and shipped for ${roadmap.name}.`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, siteName: "Point7" },
    twitter: { card: "summary", title, description },
  };
}

export default async function RoadmapPage({
  params,
}: PageProps<"/roadmap/[slug]">) {
  const { slug } = await params;
  const roadmap = (await getRoadmaps()).find((r) => r.slug === slug);
  if (!roadmap) notFound();

  const open = OPEN.map(({ status, title }) => ({
    title,
    cards: roadmap.cards.filter((card) => card.status === status),
  })).filter(({ cards }) => cards.length > 0);
  const done = shipped(roadmap);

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
                { name: slug },
              ]}
            />
          }
          word={roadmap.name}
          title={`${roadmap.name} roadmap`}
        />

        <div className={`site-container ${styles.sections}`}>
          {open.map(({ title, cards }) => (
            <section key={title} className={styles.section}>
              <h2 className="h2">{title}</h2>
              <CardList cards={cards} />
            </section>
          ))}
          {done.length > 0 && (
            <section className={styles.section}>
              <h2 className="h2">Shipped</h2>
              <div>
                <CardList cards={done.slice(0, 5)} />
                <p className={`body ${styles.more}`}>
                  <Link className="link" href={`/roadmap/${slug}/changelog`}>
                    Read the changelog
                  </Link>
                </p>
              </div>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
