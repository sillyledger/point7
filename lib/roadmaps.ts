/**
 * Public roadmaps, kept in the dashboard and stored in Supabase
 * (roadmap_boards, roadmap_cards, roadmap_tags). The anon key can only read
 * boards marked public.
 *
 * Every roadmap page reads the same cached list, tagged `point7-roadmaps`, so
 * one call to /api/revalidate refreshes them all.
 */

export const ROADMAPS_TAG = "point7-roadmaps";

export type Status = "planned" | "in-progress" | "in-review" | "shipped";

export type Card = {
  id: string;
  title: string;
  status: Status;
  note: string;
  label?: string;
  shippedAt?: string;
};

export type Roadmap = {
  slug: string;
  name: string;
  updatedAt: string;
  cards: Card[];
};

type Row = {
  slug: string;
  name: string;
  updated_at: string;
  cards: {
    id: string;
    title: string;
    status: Status;
    shipped_note: string | null;
    shipped_at: string | null;
    tag: string | null;
  }[];
  tags: { id: string; name: string }[];
};

/**
 * All public roadmaps with at least one card. Without SUPABASE_URL /
 * SUPABASE_ANON_KEY (a local build without env) there are none; a failing
 * request throws, so an ISR refresh keeps serving the last good page.
 */
export async function getRoadmaps(): Promise<Roadmap[]> {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.warn("[roadmaps] SUPABASE_URL / SUPABASE_ANON_KEY not set: none.");
    return [];
  }

  const query = new URLSearchParams({
    select:
      "slug,name,updated_at,cards:roadmap_cards(id,title,status,shipped_note,shipped_at,tag),tags:roadmap_tags(id,name)",
    is_public: "eq.true",
    order: "name.asc",
    "cards.order": "created_at.desc",
  });
  const res = await fetch(`${url}/rest/v1/roadmap_boards?${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    next: { tags: [ROADMAPS_TAG], revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`[roadmaps] Supabase ${res.status}: ${await res.text()}`);
  }
  const rows = (await res.json()) as Row[];
  return rows
    .filter((row) => row.cards.length > 0)
    .map((row) => {
      const labels = new Map(row.tags.map((tag) => [tag.id, tag.name]));
      return {
        slug: row.slug,
        name: row.name,
        updatedAt: row.updated_at,
        cards: row.cards.map((card) => ({
          id: card.id,
          title: card.title,
          status: card.status,
          note: card.shipped_note ?? "",
          label: card.tag ? labels.get(card.tag) : undefined,
          shippedAt: card.shipped_at ?? undefined,
        })),
      };
    });
}

/** Shipped cards, newest first; cards without a date close the list. */
export function shipped(roadmap: Roadmap) {
  return roadmap.cards
    .filter((card) => card.status === "shipped")
    .sort((a, b) => (b.shippedAt ?? "").localeCompare(a.shippedAt ?? ""));
}

/** Shipped cards grouped by month: "September 2026", then "earlier". */
export function byMonth(cards: Card[]) {
  const months = new Map<string, Card[]>();
  for (const card of cards) {
    const month = card.shippedAt
      ? new Date(card.shippedAt).toLocaleDateString("en-GB", {
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })
      : "earlier";
    months.set(month, [...(months.get(month) ?? []), card]);
  }
  return [...months];
}
