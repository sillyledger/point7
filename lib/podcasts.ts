/**
 * The five shows on /media/podcasts. One record drives the index shelf and
 * the internal show pages; an href starting with `/` stays on point7.be.
 */
export type Show = {
  /** URL slug for the internal detail page. */
  slug: string;
  /** As set on the page: the site is lowercase everywhere. */
  name: string;
  /** The show's own casing, for structured data only. */
  proper?: string;
  href: string;
  /** Level as shown above the spine, e.g. "A1 — A2". */
  level: string;
  /** One-word descriptor under the floor line. */
  tag: string;
  /** Which of the four levels (1 = A1 … 4 = B2) the show covers. */
  range: [number, number] | null;
  /** The vertical mono line beside the name. `{hl}…{/hl}` marks the accent. */
  code: string;
  description: string;
  exception?: boolean;
};

export const shows: Show[] = [
  {
    slug: "story-valley",
    name: "story valley",
    proper: "Story Valley",
    href: "https://studybrew.co/stories/story-valley",
    level: "A1 — A2",
    tag: "for kids",
    range: [1, 2],
    code: 'play("{hl}story-valley{/hl}")',
    description:
      "Short stories for children, told slowly and clearly. Nothing to prepare, nothing to look up.",
  },
  {
    slug: "story-brew",
    name: "story brew",
    proper: "Story Brew",
    href: "https://studybrew.co/stories/bedtime",
    level: "B1 — B2",
    tag: "bedtime",
    range: [3, 4],
    code: "sleep --{hl}bedtime{/hl}",
    description:
      "Slow English bedtime stories. Long enough to fall asleep to, short enough to finish.",
  },
  {
    slug: "study-brew",
    name: "study brew",
    proper: "Study Brew",
    href: "https://studybrew.co",
    level: "B1 — B2",
    tag: "daily life",
    range: [3, 4],
    code: "brew --{hl}daily{/hl}",
    description:
      "Everyday stories at a slow pace: work, food, transport, the small things that fill a week.",
  },
  {
    slug: "echo-room",
    name: "echo room",
    proper: "Echo Room",
    href: "/media/podcasts/echo-room",
    level: "B2",
    tag: "natural pace",
    range: [4, 4],
    code: "echo --{hl}pace{/hl}=natural",
    description:
      "A B2 podcast about ordinary life. One topic per episode, five to ten minutes, in clear English at a natural pace.",
  },
  {
    slug: "benchmark",
    name: "benchmark",
    proper: "BENCHMARK",
    href: "https://open.spotify.com/show/765k4LuyZrS2sYEkXHOZ47",
    level: "—",
    tag: "the exception",
    range: null,
    code: "record --{hl}private{/hl}",
    description:
      "My personal audio journal. No lesson plan, no vocabulary list — just notes on what I’m building, reading and thinking about that week.",
    exception: true,
  },
];

export function getShow(slug: string): Show | undefined {
  return shows.find((show) => show.slug === slug);
}
