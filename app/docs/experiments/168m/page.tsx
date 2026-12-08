import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "../../shared.module.css";
import local from "./experiment.module.css";
import { ArrowUpRight } from "@/components/ArrowUpRight";
import { PageHero } from "@/components/PageHero";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";

const SITE = "https://point7.be";
const URL = `${SITE}/docs/experiments/168m`;
const TITLE = "The $168M Challenge · Point 7 Docs";
const DESCRIPTION =
  "A long-term entrepreneurial experiment with one deliberately absurd target: $168 million in lifetime gross revenue.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Point 7",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const plex = IBM_Plex_Sans({ weight: ["400", "600"], subsets: ["latin"] });

export default function ChallengePage() {
  return (
    <div className={`page-shell ${styles.page}`}>
      <Rule />
      <Nav active="docs" />

      <main className="page-main">
        <PageHero
          path={`${SITE}/docs/experiments/168m`}
          word="168m"
          title="The $168M Challenge"
          lead="An experiment from Point 7."
        />

        <article className={local.prose} aria-label="Document">
          <section className={local.section}>
            <h2 className={`h3 ${local.heading}`}>Overview</h2>
            <p className={`${plex.className} ${local.body}`}>
              The $168M Challenge is a long-term entrepreneurial experiment with
              one deliberately absurd target: generating{" "}
              <strong>$168 million in lifetime gross revenue</strong>.
            </p>
            <p className={`${plex.className} ${local.body}`}>
              It started as a personal challenge, but it has become a broader
              experiment in building independent internet businesses, software
              products, educational media, and digital assets.
            </p>
            <p className={`${plex.className} ${local.body}`}>
              The idea is simple: start small, build things that generate value,
              reinvest where it makes sense, and see how far independent
              execution can go.
            </p>
          </section>

          <section className={local.section}>
            <h2 className={`h3 ${local.heading}`}>The approach</h2>
            <p className={`${plex.className} ${local.body}`}>
              There is no single business model or predefined roadmap.
            </p>
            <p className={`${plex.className} ${local.body}`}>
              The experiment explores multiple paths, including:
            </p>
            <ul className={`${plex.className} ${local.list}`}>
              <li>Independent software and SaaS products</li>
              <li>Educational media and content</li>
              <li>Digital products and online platforms</li>
              <li>Other internet-based business opportunities</li>
            </ul>
            <p className={`${plex.className} ${local.body}`}>
              Everything starts from a self-funded position. The goal is to
              build sustainable revenue without relying on traditional venture
              capital.
            </p>
          </section>

          <section className={local.section}>
            <h2 className={`h3 ${local.heading}`}>Tracking progress</h2>
            <p className={`${plex.className} ${local.body}`}>
              The challenge is tracked publicly, including revenue, expenses,
              runway, and the overall financial position.
            </p>
            <p className={`${plex.className} ${local.body}`}>
              The target is intentionally ambitious. The interesting part is
              everything that happens between zero and the final number.
            </p>
            <p className={`${plex.className} ${local.note}`}>
              <strong>Live scoreboard and ongoing updates:</strong>
              <br />
              <a
                className={`link ${local.scoreboard}`}
                href="https://www.pieterborremans.com/168"
                target="_blank"
                rel="noopener noreferrer"
              >
                The $168M Challenge — Pieter Borremans
                <span className={local.arrow} aria-hidden="true">
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </p>
            <p className={`${plex.className} ${local.body}`}>
              This page documents the experiment from Point 7&apos;s
              perspective. The personal blog remains the place for the ongoing
              story, decisions, experiments, and lessons along the way.
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
