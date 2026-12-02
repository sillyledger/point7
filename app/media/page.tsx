import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./media.module.css";
import { glyphs } from "@/lib/glyphs/media";
import { Footer } from "@/components/Footer";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";

const SITE = "https://point7.be";
const URL = `${SITE}/media`;
const PERSON = `${SITE}/about#person`;
const TITLE = "Media · Point 7";
const DESCRIPTION =
  "Blogs and podcasts from Point 7: writing on building alone and life in Taiwan, plus English-learning story podcasts recorded in Taichung.";
const IMAGE = `${SITE}/pieter-borremans.jpeg`;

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
    images: [{ url: IMAGE, alt: "Pieter Borremans, founder of Point 7, in Taichung, Taiwan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

/* ---------- Data ---------- */

type Item = {
  name: string;
  description: string;
  /** Mono text on the right (domain or handle). */
  meta: string;
  href: string;
};

type ContentItem = Item & { icon: ReactNode; blog?: boolean };

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const icons = {
  pen: <path {...line} d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" />,
  terminal: (
    <>
      <rect {...line} x="3" y="4" width="18" height="16" rx="2" />
      <path {...line} d="M7 10l3 2-3 2M12.5 15H17" />
    </>
  ),
  picture: (
    <>
      <rect {...line} x="3" y="5" width="18" height="14" rx="2" />
      <circle {...line} cx="9" cy="10" r="1.5" />
      <path {...line} d="M21 15.5l-5-4.5-8 8" />
    </>
  ),
  video: (
    <>
      <rect {...line} x="3" y="5" width="18" height="14" rx="3" />
      <path {...line} d="M10.5 9.5v5l4-2.5z" />
    </>
  ),
  essay: <path {...line} d="M6 3h9l3 3v15H6zM9 10h6M9 14h6M9 18h3.5" />,
};

const content: ContentItem[] = [
  {
    name: "pieterborremans.com",
    description: "Build log and the main blog",
    meta: "pieterborremans.com",
    href: "https://pieterborremans.com",
    icon: icons.pen,
    blog: true,
  },
  {
    name: "indiehacker.blog",
    description: "Reflections on building alone",
    meta: "indiehacker.blog",
    href: "https://www.indiehacker.blog",
    icon: icons.terminal,
    blog: true,
  },
  {
    name: "pieter.tw",
    description: "Life in Taiwan, mostly in pictures",
    meta: "pieter.tw",
    href: "https://pieter.tw",
    icon: icons.picture,
    blog: true,
  },
  {
    name: "YouTube",
    description: "Video versions of the shows and more",
    meta: "@PieterBorremans",
    href: "https://www.youtube.com/@PieterBorremans",
    icon: icons.video,
  },
  {
    name: "Medium",
    description: "Selected essays, republished",
    meta: "@borremanspieter",
    href: "https://medium.com/@borremanspieter",
    icon: icons.essay,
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
        meta: "echoroom.xyz",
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
        meta: "studybrew.co",
        href: "https://studybrew.co",
      },
      {
        name: "Story Brew",
        description: "Bedtime stories for learners, B1–B2",
        meta: "studybrew.co",
        href: "https://studybrew.co/stories/bedtime",
      },
      {
        name: "Story Valley",
        description: "Short stories for kids, A1–A2",
        meta: "studybrew.co",
        href: "https://studybrew.co/stories/story-valley",
      },
      {
        name: "Good Morning with Pieter",
        description: "A few calm minutes to start the day, A2",
        meta: "studybrew.co",
        href: "https://studybrew.co",
      },
      {
        name: "Things Worth Knowing",
        description: "One fact in two minutes, C1–C2",
        meta: "studybrew.co",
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

/* ---------- Pieces ---------- */

/** Seven bar heights from the show name (FNV-1a hash → xorshift), so each
 *  waveform is stable between builds but different per show. */
function waveform(name: string) {
  let h = 0x811c9dc5;
  for (const ch of name) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return Array.from({ length: 7 }, () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    h >>>= 0;
    return 5 + (h % 16); // 5–20 of a 22-unit box
  });
}

function Waveform({ name }: { name: string }) {
  const bars = waveform(name);
  return (
    <svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true">
      {bars.map((height, i) => (
        <rect
          key={i}
          x={i * 4}
          y={(22 - height) / 2}
          width="2"
          height={height}
          rx="1"
          // var() only works through style, not the fill attribute.
          style={{ fill: i === 3 ? "var(--accent)" : "currentColor" }}
        />
      ))}
    </svg>
  );
}

function Row({ item, icon }: { item: Item; icon: ReactNode }) {
  return (
    <li className={styles.item}>
      <a
        className={styles.rowLink}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className={styles.icon}>{icon}</span>
        <span className={styles.text}>
          <span className={styles.name}>{item.name}</span>
          <span className={styles.description}>{item.description}</span>
        </span>
        <span className={styles.meta}>
          <span className={styles.domain}>{item.meta}</span>
          <span className={styles.arrow} aria-hidden="true">
            ↗
          </span>
        </span>
      </a>
    </li>
  );
}

/* ---------- Page ---------- */

export default function MediaPage() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Rule className={styles.rules} />
      <Nav active="media" />

      <main className={`site-container ${styles.main}`}>
        <section className={styles.hero}>
          <h1 className={styles.heading}>
            <span className={styles.srOnly}>Media: blogs and podcasts</span>
            <GlyphTitle glyphs={glyphs} decorative />
          </h1>
          <div className={styles.row}>
            <div />
            <p className={styles.intro}>
              The writing and the audio. Blogs I keep up, and podcasts I record
              myself, most of them stories for people learning English.
            </p>
          </div>
        </section>

        <section className={styles.overview}>
          <article className={styles.panel} id="content">
            <p className={styles.path}>
              /media/<span className={styles.accent}>content</span>
            </p>
            <h2 className={styles.h2}>content</h2>
            <p className={styles.lead}>
              Writing about building alone, life in Taiwan, and whatever
              I&apos;m working on that week.
            </p>
            <ul className={styles.list}>
              {content.map((item) => (
                <Row
                  key={item.name}
                  item={item}
                  icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                      {item.icon}
                    </svg>
                  }
                />
              ))}
            </ul>
            <Link className={styles.more} href="/media/content">
              all content →
            </Link>
          </article>

          <article className={styles.panel} id="podcasts">
            <p className={styles.path}>
              /media/<span className={styles.accent}>podcasts</span>
            </p>
            <h2 className={styles.h2}>podcasts</h2>
            <p className={styles.lead}>
              Recorded in Taichung, in my own voice. No AI voices on any of
              them.
            </p>
            {podcastGroups.map((group) => (
              <div key={group.label} className={styles.group}>
                <h3 className={styles.groupLabel}>{group.label}</h3>
                <ul className={styles.list}>
                  {group.shows.map((show) => (
                    <Row
                      key={show.name}
                      item={show}
                      icon={<Waveform name={show.name} />}
                    />
                  ))}
                </ul>
              </div>
            ))}
            <Link className={styles.more} href="/media/podcasts">
              all podcasts →
            </Link>
          </article>
        </section>
      </main>

      <Footer />
    </div>
  );
}
