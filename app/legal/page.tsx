import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "./legal.module.css";
import { glyphs } from "@/lib/glyphs/legal";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";
import { ids, JsonLd, SITE } from "@/lib/schema";

const URL = `${SITE}/legal`;
const TITLE = "Legal · Point 7";
const DESCRIPTION =
  "Who runs point7.be and what happens to your data: no analytics, no tracking, no cookies.";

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

const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${URL}#page`,
  url: URL,
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": ids.website },
  about: { "@id": ids.point7 },
};

export default function LegalPage() {
  return (
    <div className={`page-shell ${styles.page}`}>
      <JsonLd data={jsonLd} />

      {/* The shared subpage header, as on /docs and /media/content. */}
      <div className={styles.top}>
        <Rule />
        <Nav />

        <section className={styles.hero}>
          <div className="site-container">
            <h1 className={styles.heading}>
              <span className="sr-only">Legal</span>
              <GlyphTitle glyphs={glyphs} decorative />
            </h1>
            <p className={`${plex.className} ${styles.lead}`}>
              Who runs this site and what happens to your data.
            </p>
          </div>
        </section>
      </div>

      <main className="page-main">
        <section className={`site-container section ${styles.content}`}>
          <div className={styles.block}>
            <h2 className="h3">Who runs point7.be</h2>
            <p className="body">
              point7.be is run by Pieter Borremans, based in Taichung, Taiwan.
              Point 7 is a brand of Ryoka Group, the name for his portfolio of
              internet brands and software. Neither Point 7 nor Ryoka Group is
              a registered company yet. When that changes, this page will be
              updated.
            </p>
          </div>

          <div className={styles.block}>
            <h2 className="h3">Contact</h2>
            <p className="body">
              <a className="link" href="mailto:p@point7.be">
                p@point7.be
              </a>
            </p>
          </div>

          <div className={styles.block}>
            <h2 className="h3">Privacy</h2>
            <p className="body">
              point7.be has no analytics, no tracking and no cookies. It sells
              nothing and has no accounts or forms. If you email p@point7.be,
              your address and message are only used to reply to you and are
              never shared. The site is hosted on Vercel, which keeps standard
              server logs, such as IP addresses, for security and operations.
              To have your emails deleted, write to p@point7.be.
            </p>
          </div>

          <div className={styles.block}>
            <h2 className="h3">Content</h2>
            <p className="body">
              Text, images and code on point7.be belong to Pieter Borremans
              unless stated otherwise. Ask before reusing them.
            </p>
          </div>

          <p className="small">Last updated: 6 December 2026</p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
