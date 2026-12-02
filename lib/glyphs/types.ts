/** Glyph data written by scripts/glyphs.mjs. Font units, 1000 UPM, y-up. */
export type GlyphPoint = { x: number; y: number; onCurve: boolean };

export type GlyphLetter = {
  char: string;
  /** x offset of the letter's origin within the word. */
  x: number;
  advance: number;
  /** SVG path, already shifted by `x`. */
  d: string;
  contours: GlyphPoint[][];
};

export type GlyphWord = {
  word: string;
  width: number;
  tracking: number;
  /** Stem-centre x of two letters, when the word is locked to the rules. */
  stems?: GlyphStem[];
  letters: GlyphLetter[];
};

export type GlyphStem = { index: number; char: string; x: number };
