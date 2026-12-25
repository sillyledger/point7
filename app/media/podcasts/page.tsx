import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "./podcasts.module.css";
import { glyphs } from "@/lib/glyphs/podcasts";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { getAudience } from "@/lib/podcast-audience";
import { shows } from "@/lib/podcasts";
import { ids, JsonLd } from "@/lib/schema";
import { SiteFooter } from "@/components/SiteFooter";
import { Audience } from "./Audience";
import { ShowShelf } from "./ShowShelf";

const SITE = "https://point7.be";
const URL = `${SITE}/media/podcasts`;
const PERSON = ids.pieter;
const TITLE = "Podcasts · Point7";
const DESCRIPTION =
  "Five shows recorded in Taichung: Story Valley, Story Brew, Study Brew and Echo Room for English learners from A1 to B2, plus BENCHMARK, a personal audio journal.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Point7",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// The editorial face for the lead and the caption.
const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

const INTRO =
  "Four shows on a level scale, easiest to hardest. The fifth sits outside it entirely.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${URL}#page`,
  url: URL,
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": ids.website },
  about: { "@id": PERSON },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: shows.map((show, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "PodcastSeries",
        name: show.proper ?? show.name,
        url: show.href,
        description: show.description,
        author: { "@id": PERSON },
        ...(show.exception ? {} : { inLanguage: "en" }),
      },
    })),
  },
};

// The audience numbers come from the dashboard: look for new ones every 10
// minutes, also after a load that failed.
export const revalidate = 600;

const showNames = Object.fromEntries(shows.map((s) => [s.slug, s.name]));

export default async function PodcastsPage() {
  const audience = await getAudience();

  return (
    <div className={`page-shell ${styles.page}`}>
      <JsonLd data={jsonLd} />

      <div className={styles.top}>
        <Rule />
        <Nav active="media" />

        <div className={`site-container ${styles.hero}`}>
          <h1 className={styles.heading}>
            <span className="sr-only">Podcasts</span>
            <GlyphTitle glyphs={glyphs} decorative />
          </h1>

          <p className={`${plex.className} ${styles.lead}`}>
            Five shows, one microphone. Four of them are built for people
            learning English — from picture-book simple to fluent B2. The fifth
            is just me thinking out loud.
          </p>
        </div>
      </div>

      <ShowShelf shows={shows} intro={INTRO} plex={plex.className} />

      {audience ? (
        <Audience data={audience} names={showNames} plex={plex.className} />
      ) : null}

      <SiteFooter />
    </div>
  );
}
