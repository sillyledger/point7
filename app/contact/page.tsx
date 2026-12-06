import Link from "next/link";
import { IBM_Plex_Sans } from "next/font/google";
import { GlyphTitle } from "@/components/GlyphTitle";
import { Nav } from "@/components/Nav";
import { glyphs } from "@/lib/glyphs/contact";
import styles from "./page.module.css";

export const metadata = {
  title: "Contact — Point 7",
  description: "Contact Point 7. p@point7.be",
};

// The tagline face, as on the homepage. Loaded on this route only.
const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

export default function ContactPage() {
  return (
    <main className={styles.split}>
      <section className={styles.blue} aria-labelledby="contact-title">
        <Nav menuOnly />

        <div className={styles.hero}>
          <h1 id="contact-title" className={styles.heading}>
            <span className="sr-only">contact</span>
            <GlyphTitle glyphs={glyphs} decorative />
          </h1>
          <p className={`${plex.className} ${styles.tagline}`}>
            Serious proposals and bad ideas both welcome.
          </p>
        </div>
      </section>

      <section className={styles.light}>
        <nav className={styles.links} aria-label="Main">
          <Link href="/about">about</Link>
          <Link href="/builds">builds</Link>
          <Link href="/media">media</Link>
          <Link href="/absurd">absurd</Link>
          <Link className={styles.current} href="/contact" aria-current="page">
            contact
          </Link>
        </nav>

        <div className={styles.center}>
          <p className={`${plex.className} ${styles.body}`}>
            A few lines on what you have in mind is enough. Builds, podcasts,
            press or something absurd, it all goes to the same inbox.
          </p>
          <a className={styles.email} href="mailto:p@point7.be">
            p@point7.be
          </a>
        </div>

        <footer className={styles.footer}>
          <span>
            © 2026 point7 ·{" "}
            <Link className={styles.footerLink} href="/legal">
              legal
            </Link>
          </span>
          <span className={styles.flags}>🇧🇪 🇬🇧 🇹🇼 TAICHUNG · LONDON</span>
        </footer>
      </section>
    </main>
  );
}
