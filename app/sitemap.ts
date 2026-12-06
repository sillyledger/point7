import type { MetadataRoute } from "next";
import { absurd } from "@/lib/absurd";

const SITE = "https://point7.be";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/builds`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/docs`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/docs/strategy`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/docs/experiments`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/docs/experiments/168m`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/media`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/media/content`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE}/media/podcasts`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE}/absurd`, changeFrequency: "monthly", priority: 0.7 },
    ...absurd.map((project) => ({
      url: `${SITE}/absurd/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    { url: `${SITE}/contact`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE}/legal`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
