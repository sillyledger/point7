@AGENTS.md

## Sitemap lastmod

Before every commit that changes a page, its data, glyphs or images, run `npm run lastmod` and include the updated lib/lastmod.json in the same commit.

(`scripts/lastmod.mjs` lists which files belong to which page. A GitHub Action re-runs it on every push to main as a safety net.)
