import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import styles from "../../shared.module.css";
import local from "./experiment.module.css";
import { PageHero } from "@/components/PageHero";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { SiteFooter } from "@/components/SiteFooter";

const SITE = "https://point7.be";
const URL = `${SITE}/docs/experiments/168m`;
const TITLE = "The $168M Challenge · Point 7 Docs";
const DESCRIPTION =
  "An experiment from Point 7: the $168M Challenge.";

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

const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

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

        <section className={local.prose} aria-label="Document">
          <p className={local.status}>write-up in progress</p>
          <p className={`${plex.className} ${local.body}`}>
            The write-up for this experiment is still being put together.
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
