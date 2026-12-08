/**
 * Point 7 Docs, written in the dashboard and stored in Supabase
 * (public.point7_docs). The anon key can only read published rows.
 *
 * Every docs page reads the same cached list, tagged `point7-docs`, so one
 * call to /api/revalidate refreshes the whole tree.
 */

export const DOCS_TAG = "point7-docs";

export const FOLDERS = [
  "foundation",
  "strategy",
  "research",
  "experiments",
  "infrastructure",
] as const;

export type Folder = (typeof FOLDERS)[number];

export const FOLDER_LEADS: Record<Folder, string> = {
  foundation:
    "What Point 7 is built on: the principles, the working rules and the things that don't change.",
  strategy:
    "Why the products exist, written down: the original problem, the decisions made, and what was deliberately left out.",
  research:
    "Notes from looking into things: markets, tools, readers, and what the numbers said.",
  experiments:
    "Things worth trying, and what came of them. Failed ideas live here too; the Absurd pages hold the ones that became public.",
  infrastructure:
    "How the studio runs: the stack, the pipelines and the tools behind every site and app.",
};

export type Doc = {
  id: string;
  folder: Folder | null;
  slug: string;
  title: string;
  summary: string;
  body: string;
  related: string[];
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export function isFolder(value: string): value is Folder {
  return (FOLDERS as readonly string[]).includes(value);
}

/** Folder number in the tree: 01-foundation … 05-infrastructure. */
export function folderNo(folder: Folder) {
  return String(FOLDERS.indexOf(folder) + 1).padStart(2, "0");
}

export function docPath(doc: Pick<Doc, "folder" | "slug">) {
  return doc.folder ? `/docs/${doc.folder}/${doc.slug}` : `/docs/${doc.slug}`;
}

function byOrder(a: Doc, b: Doc) {
  return a.sort_order - b.sort_order || a.title.localeCompare(b.title);
}

/**
 * All published docs. Without SUPABASE_URL / SUPABASE_ANON_KEY (a local
 * build without env) the docs are simply empty; a failing request throws, so
 * an ISR refresh keeps serving the last good page.
 */
export async function getDocs(): Promise<Doc[]> {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.warn("[docs] SUPABASE_URL / SUPABASE_ANON_KEY not set: no docs.");
    return [];
  }

  const query = new URLSearchParams({
    select:
      "id,folder,slug,title,summary,body,related,sort_order,created_at,updated_at",
    status: "eq.published",
    order: "sort_order.asc,title.asc",
  });
  const res = await fetch(`${url}/rest/v1/point7_docs?${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    next: { tags: [DOCS_TAG], revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`[docs] Supabase ${res.status}: ${await res.text()}`);
  }
  const rows = (await res.json()) as Doc[];
  return rows
    .filter((d) => d.folder === null || isFolder(d.folder))
    .map((d) => ({ ...d, related: d.related ?? [], body: d.body ?? "" }))
    .sort(byOrder);
}

export function docsIn(docs: Doc[], folder: Folder | null) {
  return docs.filter((d) => d.folder === folder);
}

export function findDoc(docs: Doc[], folder: Folder | null, slug: string) {
  return docs.find((d) => d.folder === folder && d.slug === slug);
}

/** The newest updated_at among the given docs. */
export function latest(docs: Doc[]) {
  return docs.reduce<string | undefined>(
    (max, d) => (!max || d.updated_at > max ? d.updated_at : max),
    undefined,
  );
}

/* --------------------------------------------------------------------------
   The editor's HTML, prepared for the page: heading anchors, the "on this
   page" list, code panels, reading time and backlinks.
   -------------------------------------------------------------------------- */

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  "#39": "'",
  apos: "'",
  nbsp: " ",
};

export function plainText(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#?\w+);/g, (m, e: string) => ENTITIES[e] ?? m)
    .replace(/\s+/g, " ")
    .trim();
}

function anchorId(text: string) {
  return (
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section"
  );
}

export type Heading = { id: string; text: string };

export function prepareBody(html: string) {
  const used = new Map<string, number>();
  const toc: Heading[] = [];

  let out = html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g,
    (_m, level: string, attrs: string, inner: string) => {
      const text = plainText(inner);
      const base = anchorId(text);
      const n = used.get(base) ?? 0;
      used.set(base, n + 1);
      const id = n ? `${base}-${n + 1}` : base;
      if (level === "2") toc.push({ id, text });
      const rest = attrs.replace(/\s+id="[^"]*"/, "");
      return `<h${level} id="${id}"${rest}><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${inner}</h${level}>`;
    },
  );

  // Code blocks use the site's dark code panel.
  out = out.replace(/<pre(\s[^>]*)?>/g, '<pre class="code-panel code">');

  // External links open in a new tab.
  out = out.replace(/<a\s([^>]*?)href="(https?:\/\/[^"]+)"([^>]*)>/g, (m, pre: string, href: string, post: string) => {
    if (/^https?:\/\/(www\.)?point7\.be(\/|$)/.test(href)) return m;
    const attrs = `${pre}href="${href}"${post}`
      .replace(/\s*target="[^"]*"/g, "")
      .replace(/\s*rel="[^"]*"/g, "");
    return `<a ${attrs} target="_blank" rel="noopener noreferrer">`;
  });

  const words = plainText(html).split(" ").filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return { html: out, toc, minutes };
}

/** Published docs whose body links to `doc` (relative or absolute URL). */
export function linkedFrom(docs: Doc[], doc: Doc) {
  const path = docPath(doc).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `href="(https?://(www\\.)?point7\\.be)?${path}/?(#[^"]*)?"`,
  );
  return docs.filter((d) => d.id !== doc.id && pattern.test(d.body));
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
