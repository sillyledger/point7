import type { Folder } from "@/lib/docs";
import type { GlyphWord } from "./types";
import { glyphs as experiments } from "./experiments";
import { glyphs as foundation } from "./foundation";
import { glyphs as infrastructure } from "./infrastructure";
import { glyphs as research } from "./research";
import { glyphs as strategy } from "./strategy";

/** Hero glyphs for each docs folder (npm run glyphs -- <folder>). */
export const folderGlyphs: Partial<Record<Folder, GlyphWord>> = {
  foundation,
  strategy,
  research,
  experiments,
  infrastructure,
};
