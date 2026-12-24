import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { DOCS_TAG } from "@/lib/docs";
import { ROADMAPS_TAG } from "@/lib/roadmaps";

/**
 * Called by the dashboard after a doc or a roadmap changes.
 * POST { secret, paths?: string[] } — with /roadmap paths it expires the
 * cached roadmaps and those pages; otherwise the cached docs list (every docs
 * page reads it) and the given /docs paths. The sitemap reads both.
 */
export async function POST(request: Request) {
  const expected = process.env.REVALIDATE_SECRET;
  if (!expected) {
    return Response.json(
      { error: "REVALIDATE_SECRET is not set." },
      { status: 500 },
    );
  }

  let body: { secret?: unknown; paths?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Expected a JSON body." }, { status: 400 });
  }

  const secret = typeof body.secret === "string" ? body.secret : "";
  const a = Buffer.from(secret);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return Response.json({ error: "Invalid secret." }, { status: 401 });
  }

  const paths = Array.isArray(body.paths)
    ? [
        ...new Set(
          body.paths.filter(
            (p): p is string =>
              typeof p === "string" &&
              /^\/(docs|roadmap)(\/[a-z0-9-]+){0,2}$/.test(p),
          ),
        ),
      ]
    : [];

  const roadmaps = paths.some((p) => p.startsWith("/roadmap"));
  const docs = !roadmaps || paths.some((p) => p.startsWith("/docs"));
  if (roadmaps) revalidateTag(ROADMAPS_TAG, { expire: 0 });
  if (docs) revalidateTag(DOCS_TAG, { expire: 0 });
  for (const path of [...(docs ? ["/docs"] : []), ...paths, "/sitemap.xml"]) {
    revalidatePath(path);
  }

  return Response.json({ revalidated: true, paths, now: Date.now() });
}
