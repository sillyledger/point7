import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "./builds.module.css";
import { glyphs } from "@/lib/glyphs/builds";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { builds } from "@/lib/builds";
import { ids, JsonLd } from "@/lib/schema";
import { SiteFooter } from "@/components/SiteFooter";

const SITE = "https://point7.be";
const URL = `${SITE}/builds`;
const PERSON = ids.pieter;
const TITLE = "Builds · Point7";
const DESCRIPTION =
  "Software from Pieter Borremans: TWO, a split-view docs editor for web with a Mac beta and iPadOS planned, Study Brew, a notebook for English learners, and Sorano, a free home for roadmaps and changelogs, and Stackdesk, a hand-picked directory of software tools.";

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

// The editorial face for the lead and the panel copy.
const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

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
    itemListElement: builds.map((build, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: build.proper ?? build.name,
        url: `${SITE}${build.href}`,
        sameAs: [build.site],
        description: build.description,
        applicationCategory: "WebApplication",
        operatingSystem: build.os,
        author: { "@id": PERSON },
        ...(build.free
          ? {
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            }
          : {}),
      },
    })),
  },
};

export default function BuildsPage() {
  return (
    <div className={`page-shell ${styles.page}`}>
      <JsonLd data={jsonLd} />

      <div className={styles.top}>
        <Rule />
        <Nav active="builds" />

        <div className={`site-container ${styles.hero}`}>
          <h1 className={styles.heading}>
            <span className="sr-only">Builds</span>
            <GlyphTitle glyphs={glyphs} decorative />
          </h1>

          <p className={`${plex.className} ${styles.lead}`}>
            Four products I design, build and run myself: a split-view docs
            editor, a notebook for English learners, a free home for
            roadmaps and changelogs, and a hand-picked directory of software
            tools.
          </p>
        </div>
      </div>

      <section className={styles.field} aria-label="Products">
        <div className={`site-container ${styles.panels}`}>
          {builds.map((build) => (
            <a
              key={build.name}
              className={
                build.main ? `${styles.panel} ${styles.main}` : styles.panel
              }
              href={build.href}
            >
              <span className={styles.name}>{build.name}</span>
              <span className={styles.command}>{build.command}</span>
              {/* The terminal: a run of output that arrives on hover. */}
              <span className={styles.output} aria-hidden="true">
                <span>{build.output[0]}</span>
                <span>{build.output[1]}</span>
                <span className={styles.ok}>{build.output[2]}</span>
              </span>
              <span className={styles.void} />
              <span className={`${plex.className} ${styles.desc}`}>
                {build.description}
              </span>
              <span className={styles.meta}>
                <span className={styles.domain}>{build.domain}</span>
                <span className={styles.arrow} aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  >
                    <path d="M6.5 17.5 17.5 6.5M9 6.5h8.5V15" />
                  </svg>
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
