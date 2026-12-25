/**
 * Follower counts for the audience section on /media/podcasts, kept in the
 * dashboard (Point7 OS). Its stats tables are closed to the anon key that docs
 * and roadmaps use, so this reads the dashboard's public endpoint, which
 * returns only what the section shows. Fetched on the server.
 */

const ENDPOINT = `${process.env.POINT7OS_URL ?? "https://os.point7.be"}/api/public/podcast-audience`;

export type Audience = {
  /** First and last day of the range, YYYY-MM-DD: the last 60 days at most. */
  start: string;
  end: string;
  /** `since`: first day with numbers, for a show that started later. */
  shows: { slug: string; since: string | null }[];
  /** Logged days only; followers in the order of `shows`, null before a start. */
  days: { date: string; followers: (number | null)[] }[];
  /** On the last day, biggest first, the smallest ones summed as "Other". */
  platforms: { name: string; followers: number }[];
};

/** Null when the numbers can't load, so the page can leave the section out. */
export async function getAudience(): Promise<Audience | null> {
  try {
    const res = await fetch(ENDPOINT, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Point7 OS ${res.status}`);
    const data = (await res.json()) as Audience;
    if (!data.shows?.length || !data.days?.length || !data.platforms?.length) {
      throw new Error("unexpected response");
    }
    return data;
  } catch (error) {
    console.error("[podcast-audience]", error);
    return null;
  }
}

/** Whole percentages that always add up to 100 (largest remainder). */
export function percentages(values: number[]): number[] {
  const total = values.reduce((sum, v) => sum + v, 0);
  if (!total) return values.map(() => 0);
  const exact = values.map((v) => (v / total) * 100);
  const out = exact.map(Math.floor);
  const left = 100 - out.reduce((sum, v) => sum + v, 0);
  exact
    .map((v, i) => ({ i, rest: v - out[i] }))
    .sort((a, b) => b.rest - a.rest)
    .slice(0, left)
    .forEach(({ i }) => out[i]++);
  return out;
}
