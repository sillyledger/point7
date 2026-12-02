import type { GlyphWord } from "./types";
import { glyphs as sourtoast } from "./sourtoast";
import { glyphs as randomFacts } from "./random-facts";
import { glyphs as stupidHit } from "./stupid-hit";

/** Hero glyphs per /absurd project slug (npm run glyphs -- "<word>"). A
 *  project without an entry falls back to live `display` text. */
export const projectGlyphs: Record<string, GlyphWord> = {
  sourtoast,
  randomfacts: randomFacts,
  stupidhit: stupidHit,
};
