import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ArrowUpRight";
import styles from "./about.module.css";
import photo from "@/public/pieter-borremans.jpeg";
import { glyphs } from "@/lib/glyphs/about";
import { Footer } from "@/components/Footer";
import { Mark } from "@/components/Mark";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";

const SITE = "https://point7.be";
const URL = `${SITE}/about`;
const TITLE = "About Pieter Borremans · Point 7";
const DESCRIPTION =
  "Pieter Borremans is a writer and software founder, born in Jakarta, raised in Brussels and based in Taichung, Taiwan, after years in San Francisco, Shenzhen and London.";
const IMAGE = `${SITE}/pieter-borremans.jpeg`;
const ALT = "Pieter Borremans, founder of Point 7, in Taichung, Taiwan";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "profile",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Point 7",
    firstName: "Pieter",
    lastName: "Borremans",
    images: [{ url: IMAGE, width: photo.width, height: photo.height, alt: ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${URL}#page`,
      url: URL,
      name: "About Pieter Borremans",
      isPartOf: { "@id": `${SITE}/#website` },
      mainEntity: { "@id": `${URL}#person` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "Point 7",
      url: SITE,
      publisher: { "@id": `${SITE}/#org` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#org`,
      name: "Point 7",
      url: SITE,
      alternateName: ["Ryoka Group", "OnPoint VC"],
      founder: { "@id": `${URL}#person` },
      sameAs: ["https://www.ryokagroup.com", "https://www.onpointvc.com"],
    },
    {
      "@type": "Person",
      "@id": `${URL}#person`,
      name: "Pieter Borremans",
      alternateName: "江銘特",
      jobTitle: "Founder",
      image: IMAGE,
      description:
        "Writer and software founder, born in Jakarta, raised in Brussels, lived in San Francisco, Shenzhen and London, now based in Taichung, Taiwan.",
      worksFor: { "@id": `${SITE}/#org` },
      founder: { "@id": `${SITE}/#org` },
      nationality: { "@type": "Country", name: "Belgium" },
      birthPlace: {
        "@type": "City",
        name: "Jakarta",
        containedInPlace: { "@type": "Country", name: "Indonesia" },
      },
      homeLocation: {
        "@type": "City",
        name: "Taichung",
        containedInPlace: { "@type": "Country", name: "Taiwan" },
      },
      knowsAbout: [
        "Software development",
        "Entrepreneurship",
        "Bootstrapping",
        "Podcasting",
        "English language learning",
        "Writing",
      ],
      email: "mailto:p@ryoka.xyz",
      sameAs: [
        "https://pieterborremans.com",
        "https://www.ryokagroup.com/founder",
        "https://pieter.tw",
        "https://www.indiehacker.blog",
        "https://www.echoroom.xyz",
        "https://www.linkedin.com/in/pieter-borremans/",
        "https://www.youtube.com/@PieterBorremans",
        "https://medium.com/@borremanspieter",
        "https://www.f6s.com/member/pieterborremans",
        "https://www.pinterest.com/borremanspieter/",
        "https://open.spotify.com/show/765k4LuyZrS2sYEkXHOZ47",
      ],
    },
  ],
};

const route = [
  { flag: "🇮🇩", label: "born", city: "Jakarta", country: "Indonesia" },
  { flag: "🇧🇪", label: "raised", city: "Brussels", country: "Belgium" },
  { flag: "🇺🇸", label: "then", city: "San Francisco", country: "United States" },
  { flag: "🇨🇳", label: "then", city: "Shenzhen", country: "China" },
  { flag: "🇬🇧", label: "then", city: "London", country: "United Kingdom" },
  { flag: "🇹🇼", label: "now", city: "Taichung", country: "Taiwan" },
];

const elsewhere = [
  { name: "pieterborremans.com", sub: "writing and the blog", href: "https://pieterborremans.com" },
  { name: "pieter.tw", sub: "life in Taiwan", href: "https://pieter.tw" },
  { name: "indiehacker.blog", sub: "notes on building alone", href: "https://www.indiehacker.blog" },
  { name: "F6S", sub: "founder profile", href: "https://www.f6s.com/member/pieterborremans" },
  { name: "BENCHMARK Podcast", sub: "on Spotify", href: "https://open.spotify.com/show/765k4LuyZrS2sYEkXHOZ47" },
  { name: "LinkedIn", sub: "pieter-borremans", href: "https://www.linkedin.com/in/pieter-borremans/" },
];

export default function AboutPage() {
  return (
    <div className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Rule />
      <Nav active="about" />

      <main className="page-main">
        <PageHero
          path="point7.be/about"
          word="about"
          glyphs={glyphs}
          title="About Pieter Borremans"
          lead="Writer, content creator and software founder. Born in Jakarta, raised in Brussels, now building from Taichung."
        />

        <section className="site-container section">
          <p className={`label ${styles.label}`}>01 / who</p>
          <div className={styles.split}>
            <div className={styles.text}>
              <h2 className="h2">Pieter Borremans</h2>
              <p className="body">
                I was born in Jakarta and grew up in the centre of Brussels.
                From there I moved to San Francisco, then Shenzhen, then
                London. Today I live in Taichung, Taiwan.
              </p>
              <p className="body">
                I started my first business at 22 and sold it years later,
                right before AI and no-code changed who gets to build software.
                After that came business and digital strategy work and coaching
                other founders. Then I went back to building my own things.
              </p>
              <p className="body">
                Everything I make now sits under Point 7: software products,
                podcasts, English-learning stories for{" "}
                <a className="link" href="https://studybrew.co">
                  Study Brew
                </a>
                , a few content sites, and some{" "}
                <Link className="link" href="/absurd">
                  projects that exist for no good reason
                </Link>
                . I build alone, and I write about what that does to you: the
                decision fatigue, the quiet weeks, the small wins that keep it
                going.
              </p>
            </div>
            <div className={styles.portrait}>
              <Image
                src={photo}
                alt="Pieter Borremans"
                fill
                sizes="(max-width: 860px) 200px, 280px"
                placeholder="blur"
                className={styles.photo}
              />
            </div>
          </div>
        </section>

        <section className="site-container section">
          <p className={`label ${styles.label}`}>02 / route</p>
          <ol className="card-grid">
            {route.map((stop) => (
              <li key={stop.city} className={styles.stop}>
                <span
                  className={
                    stop.label === "now" ? `label ${styles.now}` : "label"
                  }
                >
                  {stop.flag} {stop.label}
                </span>
                <h3 className={`h3 ${styles.city}`}>{stop.city}</h3>
                <span className="small">{stop.country}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="site-container section" id="seven">
          <p className={`label ${styles.label}`}>03 / the .7</p>
          <div className={styles.split}>
            <div className={styles.text}>
              <h2 className="h2">Why .be, and why 7</h2>
              <p className="body">
                The .be is the Belgian domain. I&apos;ve been away from Belgium
                for a long time, and putting the name on a Belgian address is
                my way of keeping that line open from Taiwan.
              </p>
              <p className="body">
                The 7 stands for the seven continents, and for a number I keep
                coming back to as a benchmark when working with data.
                There&apos;s a longer story behind it, and it gets its own post.
              </p>
            </div>
            <div className={styles.seven}>
              <Mark size={200} />
            </div>
          </div>
        </section>

        <section className="site-container section">
          <p className={`label ${styles.label}`}>04 / elsewhere</p>
          <ul className="card-grid">
            {elsewhere.map((item) => (
              <li key={item.name}>
                <a
                  className={styles.tile}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    <span className={`h3 ${styles.tileName}`}>{item.name}</span>
                    <span className={`small ${styles.tileSub}`}>{item.sub}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}
