import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { ids, JsonLd } from "@/lib/schema";
import { SiteFooter } from "@/components/SiteFooter";
import { getShow, shows } from "@/lib/podcasts";
import styles from "./show.module.css";

const SITE = "https://point7.be";

type Panel = {
  code: string;
  title: string;
  copy: string;
  foot: string;
  href?: string;
};

type Sheet = {
  slug: string;
  name: string;
  description: string;
  lead: ReactNode;
  sameAs: string;
  panels: [Panel, Panel, Panel];
};

const sheets: Record<string, Sheet> = {
  "echo-room": {
    slug: "echo-room",
    name: "Echo Room",
    description:
      "B2 English at a natural pace. One topic per episode, five to ten minutes, averaging around seven.",
    lead: (
      <>
        B2 English at a natural pace. One topic per episode, five to ten minutes,
        averaging around seven. <strong>Echo Room</strong> is ordinary life
        without the classroom voice.
      </>
    ),
    sameAs: "https://www.echoroom.xyz",
    panels: [
      {
        code: "B2 English",
        title: "one topic",
        copy: "Each episode takes one subject and stays with it. No lesson plan attached, just something worth listening to.",
        foot: "echoroom.xyz",
        href: "https://www.echoroom.xyz",
      },
      {
        code: "natural pace",
        title: "no classroom",
        copy: "Clear English at the speed people actually speak. B2 without the lesson-plan voice.",
        foot: "ordinary life",
      },
      {
        code: "5–10 min range",
        title: "≈ 7 minutes",
        copy: "Most episodes land around seven minutes. Long enough to get into a subject, short enough to fit between other things.",
        foot: "average length",
      },
    ],
  },
  "story-valley": {
    slug: "story-valley",
    name: "Story Valley",
    description:
      "A1–A2 English stories for kids, three to four minutes long, read slowly by a non-native speaker who learned English too.",
    lead: (
      <>
        A1–A2 English stories for kids, read slowly by a non-native speaker who
        learned English too. <strong>Listen together, read along, and keep the
        words.</strong>
      </>
    ),
    sameAs: "https://studybrew.co/stories/story-valley",
    panels: [
      {
        code: "A1 — A2 · 3–4 min",
        title: "short stories",
        copy: "Stories about Sara, Lucy, Tom and Ben. Made for kids to enjoy, and for grown-ups learning English with them.",
        foot: "studybrew.co/stories/story-valley",
        href: "https://studybrew.co/stories/story-valley",
      },
      {
        code: "read by a learner",
        title: "slow and clear",
        copy: "Short sentences, read slowly by someone who learned English too. No ads, no sign-up.",
        foot: "listen together",
      },
      {
        code: "full text + words",
        title: "read along",
        copy: "Every story has its full text and words to know. Saved words come back in daily review.",
        foot: "study brew account",
      },
    ],
  },
  "story-brew": {
    slug: "story-brew",
    name: "Story Brew",
    description:
      "B1–B2 bedtime stories in slow, calm English, seven to nine minutes on average, with recurring characters.",
    lead: (
      <>
        B1–B2 bedtime stories in slow, calm English. Seven to nine minutes on
        average, with <strong>Luna, Princess Maja and Caspian</strong> returning
        across stories.
      </>
    ),
    sameAs: "https://studybrew.co/stories?show=story-brew",
    panels: [
      {
        code: "B1 — B2 · 7–9 min",
        title: "bedtime stories",
        copy: "Slow, calm English to fall asleep to. Read by a non-native speaker who learned English too.",
        foot: "studybrew.co/stories?show=story-brew",
        href: "https://studybrew.co/stories?show=story-brew",
      },
      {
        code: "recurring characters",
        title: "familiar voices",
        copy: "Luna the Cat, Princess Maja and Caspian come back across stories, so the English gets easier as you know them.",
        foot: "bedtime",
      },
      {
        code: "slow english",
        title: "wind down",
        copy: "Short enough for a nightly listen, calm enough to drift off to. Clear English, not AI voices.",
        foot: "listen and read along",
      },
    ],
  },
  "study-brew": {
    slug: "study-brew",
    name: "Study Brew",
    description:
      "B1–B2 everyday stories in clear English, about five minutes, with recurring characters.",
    lead: (
      <>
        B1–B2 everyday stories in clear English. About five minutes, with
        <strong> Anna, Daniel, Lisa and Chloe</strong> across daily life, travel
        and work.
      </>
    ),
    sameAs: "https://studybrew.co/stories?show=study-brew",
    panels: [
      {
        code: "B1 — B2 · about 5 min",
        title: "everyday stories",
        copy: "Daily life, travel and work. Read by a non-native speaker who learned English too.",
        foot: "studybrew.co/stories?show=study-brew",
        href: "https://studybrew.co/stories?show=study-brew",
      },
      {
        code: "recurring characters",
        title: "the regulars",
        copy: "Anna the curious traveller, Daniel the quiet problem-solver, Lisa the new starter and Chloe the student abroad.",
        foot: "characters you know",
      },
      {
        code: "listen and keep words",
        title: "real english",
        copy: "Clear English, not AI voices. Listen, read along, and keep the words you want to remember.",
        foot: "study brew account",
      },
    ],
  },
  benchmark: {
    slug: "benchmark",
    name: "BENCHMARK",
    description:
      "A personal audio journal with no set schedule, recorded at random, about what I'm building and figuring out.",
    lead: (
      <>
        My podcast. I talk about what I’m building and what I’m figuring out
        along the way. <strong>No set schedule — I record it at random.</strong>
      </>
    ),
    sameAs: "https://www.pieterborremans.com/podcast",
    panels: [
      {
        code: "no schedule · no level",
        title: "when it happens",
        copy: "There is no rhythm to it. I record when there's something worth talking about.",
        foot: "pieterborremans.com/podcast",
        href: "https://www.pieterborremans.com/podcast",
      },
      {
        code: "personal audio journal",
        title: "no lesson plan",
        copy: "No vocabulary list, no level ladder. Just notes on what I'm building, reading and thinking about.",
        foot: "the exception",
      },
      {
        code: "spotify / apple / castbox",
        title: "out there",
        copy: "Available on Spotify, Apple Podcasts and Castbox. This one sits outside the English-learning scale.",
        foot: "listen wherever",
      },
    ],
  },
};

function getSheet(slug: string): Sheet | undefined {
  return sheets[slug];
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(sheets).map((sheet) => ({ slug: sheet.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sheet = getSheet(slug);
  if (!sheet) return {};

  const URL = `${SITE}/media/podcasts/${sheet.slug}`;
  const TITLE = `${sheet.name} — Point 7`;

  return {
    title: TITLE,
    description: sheet.description,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      url: URL,
      title: TITLE,
      description: sheet.description,
      siteName: "Point 7",
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: sheet.description,
    },
  };
}

const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

/**
 * A single show as a sheet: the light ground stays, cobalt is one field
 * inside the grid. Each sheet is driven by data in this file.
 */
export default async function PodcastShowPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const show = getShow(slug);
  const sheet = getSheet(slug);
  if (!show || !sheet) notFound();

  const URL = `${SITE}/media/podcasts/${sheet.slug}`;
  const others = shows.filter((item) => item.slug !== show.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    "@id": `${URL}#show`,
    url: URL,
    name: sheet.name,
    description: sheet.description,
    author: { "@id": ids.pieter },
    inLanguage: "en",
    sameAs: [sheet.sameAs],
  };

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
            <p className={`${plex.className} ${styles.lead}`}>{sheet.lead}</p>
          </div>
        </section>
      </div>

      <main className="page-main">
        <section
          className={`site-container ${styles.panels}`}
          aria-label={`${show.name} details`}
        >
          {sheet.panels.map((panel, index) => {
            const body = (
              <>
                <span className={styles.code}>{panel.code}</span>
                <h2 className={styles.panelTitle}>{panel.title}</h2>
                <p className={`${plex.className} ${styles.panelCopy}`}>
                  {panel.copy}
                </p>
                <div className={styles.panelFoot}>
                  <span>{panel.foot}</span>
                  {panel.href ? (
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
                  ) : (
                    <span>—</span>
                  )}
                </div>
              </>
            );

            const className = `${styles.panel} ${
              index === 0 ? styles.primary : ""
            }`;

            return panel.href ? (
              <a
                key={panel.title}
                className={className}
                href={panel.href}
                target="_blank"
                rel="noreferrer"
              >
                {body}
              </a>
            ) : (
              <div key={panel.title} className={className}>
                {body}
              </div>
            );
          })}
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
