import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { DOCS_TAG } from "@/lib/docs";

/**
 * Called by the dashboard after a doc is saved, published or deleted.
 * POST { secret, paths?: string[] } — expires the cached docs list (every
 * docs page and the sitemap read it) and the given /docs paths.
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
              (p === "/docs" || /^\/docs\/[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(p)),
          ),
        ),
      ]
    : [];

  revalidateTag(DOCS_TAG, { expire: 0 });
  for (const path of ["/docs", ...paths, "/sitemap.xml"]) revalidatePath(path);

  return Response.json({ revalidated: true, paths, now: Date.now() });
}
