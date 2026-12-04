import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "./content.module.css";
import { glyphs } from "@/lib/glyphs/content";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";

const SITE = "https://point7.be";
const URL = `${SITE}/media/content`;
const PERSON = `${SITE}/about#person`;
const TITLE = "Content · Point 7";
const DESCRIPTION =
  "Three blogs from Pieter Borremans: the personal blog, a photo diary from Taiwan, and notes on building software alone.";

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

type Blog = {
  name: string;
  href: string;
  domain: string;
  description: string;
  /** The command line that always sits under the name. */
  command: string;
  /** The terminal that opens on hover: two input lines and a result. */
  output: [string, string, string];
  /** The main blog: lit by default, and the widest column. */
  main?: boolean;
};

const blogs: Blog[] = [
  {
    name: "personal blog",
    href: "https://pieterborremans.com",
    domain: "pieterborremans.com",
    description:
      "Essays, notes and links. Whatever I’m building, reading or arguing with that week.",
    command: '> read("notes")',
    output: ["$ ls ~/essays", "$ cat latest.md", "✓ published"],
    main: true,
  },
  {
    name: "my life in taiwan",
    href: "https://pieter.tw",
    domain: "pieter.tw",
    description:
      "Pictures and small notes from Taichung. A life in a second language, mostly in photographs.",
    command: "open ~/taiwan",
    output: ["$ open ~/taiwan", "$ ls photos/ | wc -l", "✓ taichung, mostly"],
  },
  {
    name: "building alone",
    href: "https://www.indiehacker.blog",
    domain: "indiehacker.blog",
    description:
      "Working without a team: shipping, doubt, and the long middle of a project.",
    command: "git log --solo",
    output: ["$ git init", "$ git commit", "✓ 1 contributor"],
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
    itemListElement: blogs.map((blog, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Blog",
        name: blog.name,
        url: blog.href,
        description: blog.description,
        author: { "@id": PERSON },
      },
    })),
  },
};

export default function ContentPage() {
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
            <span className="sr-only">Content</span>
            <GlyphTitle glyphs={glyphs} decorative />
          </h1>

          <p className={`${plex.className} ${styles.lead}`}>
            Three places I write, each with its own job: the main blog, a photo
            diary from Taiwan, and a running note on working alone.
          </p>
        </div>
      </div>

      <section className={styles.field} aria-label="Blogs">
        <div className={`site-container ${styles.panels}`}>
          {blogs.map((blog) => (
            <a
              key={blog.name}
              className={
                blog.main ? `${styles.panel} ${styles.main}` : styles.panel
              }
              href={blog.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className={styles.name}>{blog.name}</span>
              <span className={styles.command}>{blog.command}</span>
              {/* The terminal: a run of output that arrives on hover. */}
              <span className={styles.output} aria-hidden="true">
                <span>{blog.output[0]}</span>
                <span>{blog.output[1]}</span>
                <span className={styles.ok}>{blog.output[2]}</span>
              </span>
              <span className={styles.void} />
              <span className={`${plex.className} ${styles.desc}`}>
                {blog.description}
              </span>
              <span className={styles.meta}>
                <span className={styles.domain}>{blog.domain}</span>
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
