import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { ids, JsonLd } from "@/lib/schema";
import { SiteFooter } from "@/components/SiteFooter";
import { getShow, shows } from "@/lib/podcasts";
import styles from "./show.module.css";

const SITE = "https://point7.be";
const URL = `${SITE}/media/podcasts/echo-room`;
const TITLE = "Echo Room — Point 7";
const DESCRIPTION =
  "B2 English at a natural pace. One topic per episode, five to ten minutes, averaging around seven.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Point 7",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "echo-room" }];
}

const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PodcastSeries",
  "@id": `${URL}#show`,
  url: URL,
  name: "Echo Room",
  description: DESCRIPTION,
  author: { "@id": ids.pieter },
  inLanguage: "en",
  sameAs: ["https://www.echoroom.xyz"],
};

/**
 * A single show as a sheet: the light ground stays, cobalt is one field
 * inside the grid. Only Echo Room has an internal page so far; the other
 * spines still go straight to their own sites.
 */
export default async function PodcastShowPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const show = getShow(slug);
  if (!show) notFound();

  const others = shows.filter((item) => item.slug !== show.slug);

  return (
    <div className={`page-shell ${styles.page}`}>
      <JsonLd data={jsonLd} />

      <div className={styles.top}>
        <Rule />
        <Nav active="media" />

        <section className={`site-container ${styles.hero}`}>
          <p className={styles.breadcrumb}>
            {"// media / podcasts / "}
            <b>{show.name}</b>
          </p>
          <h1 className={styles.heading}>{show.name}</h1>
          <div className={styles.leadRow}>
            <div />
            <p className={`${plex.className} ${styles.lead}`}>
              B2 English at a natural pace. One topic per episode, five to ten
              minutes, averaging around seven. <strong>Echo Room</strong> is
              ordinary life without the classroom voice.
            </p>
          </div>
        </section>
      </div>

      <main className="page-main">
        <section className={`site-container ${styles.panels}`} aria-label="Echo Room">
          <a
            className={`${styles.panel} ${styles.primary}`}
            href="https://www.echoroom.xyz"
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.code}>B2 English</span>
            <h2 className={styles.panelTitle}>one topic</h2>
            <p className={`${plex.className} ${styles.panelCopy}`}>
              Each episode takes one subject and stays with it. No lesson plan
              attached, just something worth listening to.
            </p>
            <div className={styles.panelFoot}>
              <span>echoroom.xyz</span>
              <svg
                className={styles.arrow}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M6.5 17.5 17.5 6.5M9 6.5h8.5V15" />
              </svg>
            </div>
          </a>

          <div className={styles.panel}>
            <span className={styles.code}>natural pace</span>
            <h2 className={styles.panelTitle}>no classroom</h2>
            <p className={`${plex.className} ${styles.panelCopy}`}>
              Clear English at the speed people actually speak. B2 without the
              lesson-plan voice.
            </p>
            <div className={styles.panelFoot}>
              <span>ordinary life</span>
              <span>—</span>
            </div>
          </div>

          <div className={styles.panel}>
            <span className={styles.code}>5–10 min range</span>
            <h2 className={styles.panelTitle}>≈ 7 minutes</h2>
            <p className={`${plex.className} ${styles.panelCopy}`}>
              Most episodes land around seven minutes. Long enough to get into a
              subject, short enough to fit between other things.
            </p>
            <div className={styles.panelFoot}>
              <span>average length</span>
              <span>—</span>
            </div>
          </div>
        </section>

        <section className={`site-container ${styles.shelf}`} aria-label="Other shows">
          {others.map((item) => {
            const internal = item.href.startsWith("/");
            return (
              <a
                key={item.slug}
                href={item.href}
                {...(internal ? {} : { target: "_blank", rel: "noreferrer" })}
                className={styles.shelfItem}
              >
                <span className={styles.shelfLevel}>{item.level}</span>
                <span className={styles.shelfName}>{item.name}</span>
              </a>
            );
          })}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
