// Dump the build-time glyph data for a word as plain JSON, so a static mockup
// can redraw the hero the same way GlyphTitle does.
import fs from "node:fs";

const words = ["media", "content", "podcasts"];
const out = {};
for (const w of words) {
  const mod = await import(`../lib/glyphs/${w}.ts`);
  out[w] = mod.glyphs;
}
fs.writeFileSync("/tmp/glyph-data.json", JSON.stringify(out));
console.log(
  words.map((w) => `${w}:${out[w].letters.length}L/${out[w].width}u`).join(" "),
);
