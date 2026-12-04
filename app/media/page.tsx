import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans } from "next/font/google";
import { ArrowUpRight } from "@/components/ArrowUpRight";
import styles from "./media.module.css";
import { glyphs } from "@/lib/glyphs/media";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";

const SITE = "https://point7.be";
const URL = `${SITE}/media`;
const PERSON = `${SITE}/about#person`;
const TITLE = "Media · Point 7";
const DESCRIPTION =
  "Blogs and podcasts from Point 7: writing on building alone and life in Taiwan, plus English-learning story podcasts recorded in Taichung.";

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

// The editorial face for the lead and section copy.
const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

/* ---------- Data retained for the existing JSON-LD ---------- */

type Item = {
  name: string;
  description: string;
  href: string;
};

type ContentItem = Item & { blog?: boolean };

const content: ContentItem[] = [
  {
    name: "pieterborremans.com",
    description: "Build log and the main blog",
    href: "https://pieterborremans.com",
    blog: true,
  },
  {
    name: "indiehacker.blog",
    description: "Reflections on building alone",
    href: "https://www.indiehacker.blog",
    blog: true,
  },
  {
    name: "pieter.tw",
    description: "Life in Taiwan, mostly in pictures",
    href: "https://pieter.tw",
    blog: true,
  },
  {
    name: "YouTube",
    description: "Video versions of the shows and more",
    href: "https://www.youtube.com/@PieterBorremans",
  },
  {
    name: "Medium",
    description: "Selected essays, republished",
    href: "https://medium.com/@borremanspieter",
  },
];

const podcastGroups: { label: string; english: boolean; shows: Item[] }[] = [
  {
    label: "monologue",
    english: false,
    shows: [
      {
        name: "Echo Room",
        description: "One voice, no script. Business, life and whatever comes up.",
        href: "https://www.echoroom.xyz",
      },
    ],
  },
  {
    label: "study brew · english learning",
    english: true,
    shows: [
      {
        name: "Study Brew",
        description: "Everyday stories at a slow pace, B1–B2",
        href: "https://studybrew.co",
      },
      {
        name: "Story Brew",
        description: "Bedtime stories for learners, B1–B2",
        href: "https://studybrew.co/stories/bedtime",
      },
      {
        name: "Story Valley",
        description: "Short stories for kids, A1–A2",
        href: "https://studybrew.co/stories/story-valley",
      },
      {
        name: "Good Morning with Pieter",
        description: "A few calm minutes to start the day, A2",
        href: "https://studybrew.co",
      },
      {
        name: "Things Worth Knowing",
        description: "One fact in two minutes, C1–C2",
        href: "https://studybrew.co",
      },
    ],
  },
];

/* ---------- JSON-LD ---------- */

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${URL}#page`,
  url: URL,
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE}/#website` },
  about: { "@id": PERSON },
  hasPart: [
    ...content
      .filter((item) => item.blog)
      .map((item) => ({
        "@type": "Blog",
        name: item.name,
        url: item.href,
        description: item.description,
        author: { "@id": PERSON },
      })),
    ...podcastGroups.flatMap((group) =>
      group.shows.map((show) => ({
        "@type": "PodcastSeries",
        name: show.name,
        url: show.href,
        description: show.description,
        author: { "@id": PERSON },
        ...(group.english ? { inLanguage: "en" } : {}),
      })),
    ),
  ],
};

/* ---------- Page ---------- */

export default function MediaPage() {
  return (
    <div className={`page-shell ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Rule />
      <Nav active="media" />

      <main className="page-main">
        <section className={styles.hero}>
          <div className={`site-container ${styles.heroInner}`}>
            <h1 className={styles.heading}>
              <span className="sr-only">Media: blogs and podcasts</span>
              <GlyphTitle glyphs={glyphs} decorative />
            </h1>
            <p className={`${plex.className} ${styles.lead}`}>
              The writing and the audio. Blogs I keep up, and podcasts I record
              myself, most of them stories for people learning English.
            </p>
          </div>
        </section>

        <section className={`site-container ${styles.sections}`}>
          <Link className={styles.row} href="/media/content" id="content">
            <span className={styles.title}>Content</span>
            <span className={`${plex.className} ${styles.description}`}>
              Writing about building alone, life in Taiwan, and whatever
              I&apos;m working on that week.
            </span>
            <span className={styles.arrow} aria-hidden="true">
              <ArrowUpRight size={28} />
            </span>
          </Link>

          <Link className={styles.row} href="/media/podcasts" id="podcasts">
            <span className={styles.title}>Podcasts</span>
            <span className={`${plex.className} ${styles.description}`}>
              Mostly educational audio for English learners. BENCHMARK is the
              exception.
            </span>
            <span className={styles.arrow} aria-hidden="true">
              <ArrowUpRight size={28} />
            </span>
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
