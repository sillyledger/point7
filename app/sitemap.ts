import type { MetadataRoute } from "next";
import { absurd } from "@/lib/absurd";
import lastmod from "@/lib/lastmod.json";
import { FOLDERS, docPath, docsIn, getDocs, latest } from "@/lib/docs";
import { getRoadmaps, shipped } from "@/lib/roadmaps";

const SITE = "https://point7.be";

type Entry = Omit<MetadataRoute.Sitemap[number], "url" | "lastModified"> & {
  path: string;
};

const pages: Entry[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/builds", changeFrequency: "monthly", priority: 0.7 },
  {
    path: "/builds/two",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  {
    path: "/builds/study-brew",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  {
    path: "/builds/stackdesk",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  {
    path: "/builds/aegos",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  { path: "/media", changeFrequency: "weekly", priority: 0.7 },
  { path: "/media/content", changeFrequency: "weekly", priority: 0.6 },
  { path: "/media/podcasts", changeFrequency: "weekly", priority: 0.6 },
  {
    path: "/media/podcasts/echo-room",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  {
    path: "/media/podcasts/story-valley",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  {
    path: "/media/podcasts/story-brew",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  {
    path: "/media/podcasts/study-brew",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  {
    path: "/media/podcasts/benchmark",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  },
  { path: "/absurd", changeFrequency: "monthly", priority: 0.7 },
  ...absurd.map((project) => ({
    path: `/absurd/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  })),
  { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
  { path: "/legal", changeFrequency: "yearly", priority: 0.3 },
];

export const revalidate = 3600;

/**
 * lastmod is each page's last real change, from the git history of its own
 * source files (lib/lastmod.json, written by `npm run lastmod`), not the
 * build time. A page without a date fails the build, so new pages get one.
 *
 * Docs come from Supabase instead: every published document and every folder
 * holding one, dated by updated_at (a folder and /docs by their newest doc).
 * So do the roadmaps: each board by its own updated_at.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const dates: Record<string, string> = lastmod;
  const static_ = pages.map(({ path, ...entry }) => {
    const lastModified = dates[path];
    if (!lastModified) {
      throw new Error(`No lastmod for ${path}: add it to scripts/lastmod.mjs and run npm run lastmod.`);
    }
    return { url: path === "/" ? SITE : `${SITE}${path}`, lastModified, ...entry };
  });

  const docs = await getDocs();
  const docsIndex: MetadataRoute.Sitemap = [
    {
      url: `${SITE}/docs`,
      lastModified: latest(docs),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];
  const folders: MetadataRoute.Sitemap = FOLDERS.filter(
    (folder) => docsIn(docs, folder).length > 0,
  ).map((folder) => ({
    url: `${SITE}/docs/${folder}`,
    lastModified: latest(docsIn(docs, folder)),
    changeFrequency: "weekly",
    priority: 0.6,
  }));
  const documents: MetadataRoute.Sitemap = docs.map((doc) => ({
    url: `${SITE}${docPath(doc)}`,
    lastModified: doc.updated_at,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const roadmaps = await getRoadmaps();
  const roadmapPages: MetadataRoute.Sitemap = roadmaps.length
    ? [
        {
          url: `${SITE}/roadmap`,
          lastModified: roadmaps.map((r) => r.updatedAt).sort().at(-1),
          changeFrequency: "weekly",
          priority: 0.6,
        },
        ...roadmaps.flatMap((roadmap) =>
          [
            `/roadmap/${roadmap.slug}`,
            ...(shipped(roadmap).length ? [`/roadmap/${roadmap.slug}/changelog`] : []),
          ].map((path) => ({
            url: `${SITE}${path}`,
            lastModified: roadmap.updatedAt,
            changeFrequency: "weekly" as const,
            priority: 0.5,
          })),
        ),
      ]
    : [];

  return [...static_, ...docsIndex, ...folders, ...documents, ...roadmapPages];
}
