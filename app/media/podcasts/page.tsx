import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "./podcasts.module.css";
import { glyphs } from "@/lib/glyphs/podcasts";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { ShowShelf, type Show } from "./ShowShelf";

const SITE = "https://point7.be";
const URL = `${SITE}/media/podcasts`;
const PERSON = `${SITE}/about#person`;
const TITLE = "Podcasts · Point 7";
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
    siteName: "Point 7",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// The editorial face for the lead and the caption.
const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

/**
 * The shelf runs easiest to hardest. `range` marks the CEFR levels the show
 * covers (A1, A2, B1, B2) so the meter can fill; BENCHMARK has none.
 */
const shows: Show[] = [
  {
    name: "story valley",
    proper: "Story Valley",
    href: "https://studybrew.co/stories/story-valley",
    level: "A1 — A2",
    tag: "for kids",
    range: [1, 2],
    code: 'play("{hl}story-valley{/hl}")',
    description:
      "Short stories for children, told slowly and clearly. Nothing to prepare, nothing to look up.",
  },
  {
    name: "story brew",
    proper: "Story Brew",
    href: "https://studybrew.co/stories/bedtime",
    level: "B1 — B2",
    tag: "bedtime",
    range: [3, 4],
    code: "sleep --{hl}bedtime{/hl}",
    description:
      "Slow English bedtime stories. Long enough to fall asleep to, short enough to finish.",
  },
  {
    name: "study brew",
    proper: "Study Brew",
    href: "https://studybrew.co",
    level: "B1 — B2",
    tag: "daily life",
    range: [3, 4],
    code: "brew --{hl}daily{/hl}",
    description:
      "Everyday stories at a slow pace: work, food, transport, the small things that fill a week.",
  },
  {
    name: "echo room",
    proper: "Echo Room",
    href: "https://www.echoroom.xyz",
    level: "B2",
    tag: "natural pace",
    range: [4, 4],
    code: "echo --{hl}pace{/hl}=natural",
    description:
      "A B2 podcast about ordinary life. One topic per episode, five to ten minutes, in clear English at a natural pace.",
  },
  {
    name: "benchmark",
    proper: "BENCHMARK",
    href: "https://open.spotify.com/show/765k4LuyZrS2sYEkXHOZ47",
    level: "—",
    tag: "the exception",
    range: null,
    code: "record --{hl}private{/hl}",
    description:
      "My personal audio journal. No lesson plan, no vocabulary list — just notes on what I’m building, reading and thinking about that week.",
    exception: true,
  },
];

const INTRO =
  "Four shows on a level scale, easiest to hardest. The fifth sits outside it entirely.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${URL}#page`,
  url: URL,
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE}/#website` },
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

export default function PodcastsPage() {
  return (
    <div className={`page-shell ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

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
            learning English — from picture-book simple to almost native. The
            fifth is just me thinking out loud.
          </p>
        </div>
      </div>

      <ShowShelf shows={shows} intro={INTRO} plex={plex.className} />

      <SiteFooter />
    </div>
  );
}
