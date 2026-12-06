import type { MetadataRoute } from "next";
import { absurd } from "@/lib/absurd";
import lastmod from "@/lib/lastmod.json";

const SITE = "https://point7.be";

type Entry = Omit<MetadataRoute.Sitemap[number], "url" | "lastModified"> & {
  path: string;
};

const pages: Entry[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/builds", changeFrequency: "monthly", priority: 0.7 },
  { path: "/docs", changeFrequency: "monthly", priority: 0.7 },
  { path: "/docs/strategy", changeFrequency: "monthly", priority: 0.6 },
  { path: "/docs/experiments", changeFrequency: "monthly", priority: 0.6 },
  { path: "/docs/experiments/168m", changeFrequency: "monthly", priority: 0.5 },
  { path: "/media", changeFrequency: "weekly", priority: 0.7 },
  { path: "/media/content", changeFrequency: "weekly", priority: 0.6 },
  { path: "/media/podcasts", changeFrequency: "weekly", priority: 0.6 },
  { path: "/absurd", changeFrequency: "monthly", priority: 0.7 },
  ...absurd.map((project) => ({
    path: `/absurd/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  })),
  { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
  { path: "/legal", changeFrequency: "yearly", priority: 0.3 },
];

/**
 * lastmod is each page's last real change, from the git history of its own
 * source files (lib/lastmod.json, written by `npm run lastmod`), not the
 * build time. A page without a date fails the build, so new pages get one.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const dates: Record<string, string> = lastmod;
  return pages.map(({ path, ...entry }) => {
    const lastModified = dates[path];
    if (!lastModified) {
      throw new Error(`No lastmod for ${path}: add it to scripts/lastmod.mjs and run npm run lastmod.`);
    }
    return { url: path === "/" ? SITE : `${SITE}${path}`, lastModified, ...entry };
  });
}
