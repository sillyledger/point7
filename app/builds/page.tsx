import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "./builds.module.css";
import { glyphs } from "@/lib/glyphs/builds";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";

const SITE = "https://point7.be";
const URL = `${SITE}/builds`;
const PERSON = `${SITE}/about#person`;
const TITLE = "Builds · Point 7";
const DESCRIPTION =
  "Software from Pieter Borremans: TWO, a docs editor for iPad, Study Brew, a notebook for English learners, and Sorano, a home for roadmaps and changelogs.";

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

// The editorial face for the lead and the panel copy.
const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

type Build = {
  /** As set on the page: the site is lowercase everywhere. */
  name: string;
  /** The product's own casing, for the structured data only. */
  proper?: string;
  href: string;
  domain: string;
  description: string;
  /** The command line that always sits under the name. */
  command: string;
  /** The terminal that opens on hover: two input lines and a result. */
  output: [string, string, string];
  /** Where it runs, for the structured data only. */
  os?: string;
  /** The lead product: lit by default, and the widest column. */
  main?: boolean;
};

const builds: Build[] = [
  {
    name: "two",
    proper: "TWO",
    href: "https://www.two.so",
    domain: "two.so",
    description:
      "A docs editor with a split-view screen, designed for iPad.",
    command: '> split("view")',
    output: ["$ two open draft.md", "$ two split 50/50", "✓ saved · ipad"],
    os: "iPadOS, Web",
    main: true,
  },
  {
    name: "study brew",
    href: "https://studybrew.co",
    domain: "studybrew.co",
    description: "The notebook for English learners.",
    command: '> learn("english")',
    output: ['$ brew add "keigo"', "$ brew review --due", "✓ words stick"],
  },
  {
    name: "sorano",
    href: "https://www.sorano.space",
    domain: "sorano.space",
    description: "Roadmap, changelog and community votes.",
    command: '> vote("roadmap")',
    output: ["$ sorano roadmap", "$ sorano changelog", "✓ votes open"],
  },
];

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
    itemListElement: builds.map((build, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: build.proper ?? build.name,
        url: build.href,
        description: build.description,
        applicationCategory: "WebApplication",
        operatingSystem: build.os ?? "Web",
        author: { "@id": PERSON },
      },
    })),
  },
};

export default function BuildsPage() {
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
        <Nav active="builds" />

        <div className={`site-container ${styles.hero}`}>
          <h1 className={styles.heading}>
            <span className="sr-only">Builds</span>
            <GlyphTitle glyphs={glyphs} decorative />
          </h1>

          <p className={`${plex.className} ${styles.lead}`}>
            Three products I design, build and run myself: a docs editor for
            iPad, a notebook for English learners, and a home for roadmaps and
            changelogs.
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
              target="_blank"
              rel="noreferrer"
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
