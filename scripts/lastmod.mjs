// Writes lib/lastmod.json: for each sitemap URL, the date of the last commit
// that touched that page's own source files (route folder, its data and
// glyphs, its images). Shared parts (nav, footer, globals, site JSON-LD) are
// left out on purpose, or every page would share one date.
//
// /docs and everything under it is dated from Supabase (updated_at) in
// app/sitemap.ts, so it isn't listed here.
//
// Run after committing page changes: npm run lastmod
// (Not at build time: Vercel builds from a shallow clone, where git history
// is incomplete.)
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const project = (slug, glyph) => [
  "app/absurd/[slug]",
  "lib/absurd.ts",
  "lib/absurd-shots.ts",
  `lib/glyphs/${glyph}.ts`,
  `public/absurd/shot-${slug}.png`,
];

export const sources = {
  "/": ["app/page.tsx", "app/_home"],
  "/about": ["app/about", "lib/glyphs/about.ts", "public/pieter-borremans.jpeg"],
  "/builds": ["app/builds", "lib/builds.ts", "lib/glyphs/builds.ts"],
  "/builds/two": ["app/builds/[slug]", "lib/builds.ts"],
  "/builds/study-brew": ["app/builds/[slug]", "lib/builds.ts"],
  "/builds/sorano": ["app/builds/[slug]", "lib/builds.ts"],
  "/builds/stackdesk": ["app/builds/[slug]", "lib/builds.ts"],
  "/builds/aegos": ["app/builds/[slug]", "lib/builds.ts"],
  "/media": [
    "app/media/page.tsx",
    "app/media/media.module.css",
    "app/media/MediaPanels.tsx",
    "app/media/MediaPanels.module.css",
    "app/media/opengraph-image.tsx",
    "app/media/twitter-image.tsx",
    "lib/glyphs/media.ts",
  ],
  "/media/content": ["app/media/content", "lib/glyphs/content.ts"],
  "/media/podcasts": [
    "app/media/podcasts",
    "lib/podcasts.ts",
    "lib/glyphs/podcasts.ts",
  ],
  "/media/podcasts/echo-room": ["app/media/podcasts/[slug]", "lib/podcasts.ts"],
  "/media/podcasts/story-valley": ["app/media/podcasts/[slug]", "lib/podcasts.ts"],
  "/media/podcasts/story-brew": ["app/media/podcasts/[slug]", "lib/podcasts.ts"],
  "/media/podcasts/study-brew": ["app/media/podcasts/[slug]", "lib/podcasts.ts"],
  "/media/podcasts/benchmark": ["app/media/podcasts/[slug]", "lib/podcasts.ts"],
  "/absurd": [
    "app/absurd/page.tsx",
    "app/absurd/absurd.module.css",
    "app/absurd/opengraph-image.tsx",
    "app/absurd/twitter-image.tsx",
    "lib/absurd.ts",
    "lib/glyphs/absurd.ts",
  ],
  "/absurd/sourtoast": project("sourtoast", "sourtoast"),
  "/absurd/randomfacts": project("randomfacts", "random-facts"),
  "/absurd/stupidhit": project("stupidhit", "stupid-hit"),
  "/contact": ["app/contact", "lib/glyphs/contact.ts"],
  "/legal": ["app/legal", "lib/glyphs/legal.ts"],
};

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();

if (git("rev-parse", "--is-shallow-repository") === "true") {
  throw new Error("Shallow clone: run `git fetch --unshallow` first.");
}

const dates = {};
for (const [path, files] of Object.entries(sources)) {
  for (const file of files) {
    if (!fs.existsSync(file)) throw new Error(`${path}: missing source ${file}`);
  }
  const dirty = git("status", "--porcelain", "--", ...files);
  if (dirty) console.warn(`! ${path} has uncommitted changes; dating it from its last commit:\n${dirty}`);
  const date = git("log", "-1", "--format=%cI", "--", ...files);
  if (!date) throw new Error(`${path}: no commits for its sources`);
  dates[path] = date;
}

fs.writeFileSync("lib/lastmod.json", JSON.stringify(dates, null, 2) + "\n");
for (const [path, date] of Object.entries(dates)) console.log(`${date}  ${path}`);
