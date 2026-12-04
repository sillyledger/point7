import type { ReactNode } from "react";
import type { Viewport } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ArrowUpRight";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "./_home/home.module.css";
import { PointSeven } from "./_home/PointSeven";
import { Mark } from "@/components/Mark";
import { Rule } from "@/components/Rule";
import { Nav } from "@/components/Nav";

// The blue theme's browser chrome colour; other pages keep the layout's.
export const viewport: Viewport = { themeColor: "#1F3FE0" };

// The tagline face. Loaded here, so only the homepage downloads it.
const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

const S = ({ children }: { children: ReactNode }) => (
  <span className={styles.string}>{children}</span>
);
const C = ({ children }: { children: ReactNode }) => (
  <span className={styles.comment}>{children}</span>
);
const nb = "  ";

const cells: {
  name: string;
  command: string;
  href?: string;
  snippet: ReactNode[];
}[] = [
  {
    name: "builds",
    command: "> list.builds()",
    href: "/builds",
    snippet: [
      "$ ls -la ./builds",
      "$ point7 status --all",
      <C key="c">✓︎ built &amp; owned</C>,
    ],
  },
  {
    name: "podcasts",
    command: 'listen("podcasts")',
    href: "/media/podcasts",
    snippet: [
      "const shows = await",
      `${nb}podcasts.all()`,
      <>
        shows.voice <C>{"// human"}</C>
      </>,
    ],
  },
  {
    name: "docs",
    command: 'read("@point7/docs")',
    snippet: [
      "import { Point7 }",
      <>
        {nb}from <S>&quot;@point7/sdk&quot;</S>
      </>,
      "await Point7.create()",
    ],
  },
  {
    name: "absurd",
    command: "git checkout absurdity",
    href: "/absurd",
    snippet: [
      ".experiment {",
      <>
        {nb}animation: <S>drift</S>
      </>,
      `${nb}${nb}8s infinite;`,
      "}",
    ],
  },
];

export default function Home() {
  return (
    <div className={`page-shell ${styles.home}`}>
      <Rule />
      <Nav menuOnly />

      <main className="page-main">
        <div className={styles.hero}>
          <PointSeven />

          <section className={`${plex.className} ${styles.intro}`}>
            <div className="site-container">
              <p className={styles.tagline}>
                <span className={styles.line}>
                  Building internet brands and software.
                </span>{" "}
                <span className={styles.line}>
                  Some ideas are so absurd, they just work, or they&apos;re{" "}
                  <Link className={styles.toast} href="/absurd/sourtoast">
                    burned toast
                  </Link>
                  .
                </span>
              </p>
            </div>
          </section>

          <section className={styles.rowSection} aria-label="Point 7">
            <div className={`site-container ${styles.row}`}>
              {cells.map((cell) => {
                const inner = (
                  <>
                    <span className={styles.arrow} aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                    <span className={styles.snippet} aria-hidden="true">
                      {cell.snippet.map((line, i) => (
                        <span key={i} className={styles.snippetLine}>
                          {line}
                        </span>
                      ))}
                    </span>
                    <span className={styles.name}>{cell.name}</span>
                    <span className={styles.command}>{cell.command}</span>
                  </>
                );
                return cell.href ? (
                  <Link key={cell.name} className={styles.cell} href={cell.href}>
                    {inner}
                  </Link>
                ) : (
                  <div key={cell.name} id={cell.name} className={styles.cell}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={`site-container ${styles.footerInner}`}>
          <div className={styles.footerTop}>
            <div className={styles.footerAbout}>
              <Link className={styles.footerMark} href="/" aria-label="Point 7 home">
                <Mark size={32} />
              </Link>
              <p>
                Independent software, educational media, and internet
                experiments. Built from Taiwan with Belgian roots.
              </p>
            </div>

            <nav className={styles.footerSite} aria-label="Footer">
              <span>{"// site"}</span>
              <Link href="/builds">builds</Link>
              <Link href="/media/podcasts">podcasts</Link>
              <Link href="/#docs">docs</Link>
              <Link href="/absurd">absurd</Link>
              <Link href="/contact">contact</Link>
            </nav>
          </div>

          <div className={styles.footerBottom}>
            <span>© 2026 Point 7 · point7.be</span>
            <span className={styles.footerPlaces}>
              🇧🇪 🇬🇧 🇹🇼 TAICHUNG · LONDON
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
