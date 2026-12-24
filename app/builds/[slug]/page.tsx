import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Rule } from "@/components/Rule";
import { ids, JsonLd } from "@/lib/schema";
import { SiteFooter } from "@/components/SiteFooter";
import { builds, getBuild } from "@/lib/builds";
import styles from "./build.module.css";

const SITE = "https://point7.be";

export const dynamicParams = false;

export function generateStaticParams() {
  return builds.map((build) => ({ slug: build.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const build = getBuild(slug);
  if (!build) return {};

  const URL = `${SITE}/builds/${build.slug}`;
  const TITLE = `${build.proper ?? build.name} — Point7`;
  const DESCRIPTION = build.metaDescription ?? build.description;

  return {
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
}

const plex = IBM_Plex_Sans({ weight: "400", subsets: ["latin"] });

/**
 * A build as a software sheet: one cobalt command field, one dark terminal,
 * then plain spec rows. Text is provisional and will be rewritten later.
 */
export default async function BuildPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const build = getBuild(slug);
  if (!build) notFound();

  const URL = `${SITE}/builds/${build.slug}`;
  const others = builds.filter((item) => item.slug !== build.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${URL}#app`,
    name: build.proper ?? build.name,
    url: URL,
    sameAs: [build.site],
    description: build.metaDescription ?? build.description,
    applicationCategory: "WebApplication",
    operatingSystem: build.os,
    author: { "@id": ids.pieter },
    ...(build.free
      ? {
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }
      : {}),
  };

  return (
    <div className={`page-shell ${styles.page}`}>
      <JsonLd data={jsonLd} />

      <div className={styles.top}>
        <Rule />
        <Nav active="builds" />

        <section className={`site-container ${styles.hero}`}>
          <p className={styles.breadcrumb}>
            {"// builds / "}
            {/* No `proper` casing: the name is lowercase everywhere. */}
            <b className={build.proper ? undefined : styles.lowercase}>
              {build.name}
            </b>
          </p>
          <h1 className={styles.heading}>{build.name}</h1>
          <div className={styles.leadRow}>
            <div />
            <p className={`${plex.className} ${styles.lead}`}>
              {build.lead.before}
              {build.lead.strong && <strong>{build.lead.strong}</strong>}
              {build.lead.after}
            </p>
          </div>
        </section>
      </div>

      <main className="page-main">
        <section className={`site-container ${styles.plate}`} aria-label={`${build.name} terminal`}>
          <div className={styles.command}>
            <span className={styles.commandLabel}>command</span>
            <span className={styles.commandText}>{build.command}</span>
            <span className={styles.commandDomain}>{build.domain}</span>
          </div>

          <div className={styles.terminal}>
            <div className={styles.terminalBar}>
              <span>{build.domain}</span>
              <a href={build.site} target="_blank" rel="noreferrer">
                open ↗
              </a>
            </div>
            <div className={styles.terminalLines}>
              {build.output.map((line, index) => (
                <span
                  key={line}
                  className={index === build.output.length - 1 ? styles.ok : undefined}
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className={`site-container ${styles.specs}`} aria-label={`${build.name} details`}>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>runs on</span>
            <span className={styles.specValue}>{build.runsOn}</span>
          </div>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>
              {build.category ? "category" : "is a"}
            </span>
            <span className={styles.specValue}>
              {build.category ?? build.kind}
            </span>
          </div>
          {build.status && (
            <div className={styles.specRow}>
              <span className={styles.specLabel}>status</span>
              <span className={styles.specValue}>{build.status}</span>
            </div>
          )}
          <div className={styles.specRow}>
            <span className={styles.specLabel}>home</span>
            <span className={styles.specValue}>
              <a
                className={styles.specLink}
                href={build.site}
                target="_blank"
                rel="noreferrer"
              >
                {build.domain}
              </a>
            </span>
          </div>
        </section>

        <section className={`site-container ${styles.note}`}>
          <div />
          <div className={styles.noteBody}>
            {build.note && <p className={plex.className}>{build.note}</p>}
            {build.sections?.map((section) => (
              <div key={section.title}>
                <h2 className="h3">{section.title}</h2>
                <p className={plex.className}>{section.body}</p>
              </div>
            ))}
            {build.more && (
              <p className={plex.className}>
                <a
                  className="link"
                  href={build.more.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {build.more.label}
                </a>
              </p>
            )}
          </div>
        </section>

        <section className={`site-container ${styles.shelf}`} aria-label="Other builds">
          <p className={styles.shelfTitle}>other builds</p>
          <div className={styles.shelfGrid}>
            {others.map((item) => (
              <a key={item.slug} href={item.href} className={styles.shelfItem}>
                <span className={styles.shelfKind}>{item.kind}</span>
                <span className={styles.shelfName}>{item.name}</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
