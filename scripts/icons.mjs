// Builds the favicon and app icons from the .7 mark.
//   app/icon.svg        64×64 rounded square, mark at 75% (see below)
//   app/apple-icon.png  180×180 full-bleed square, mark at ~60%
//   app/favicon.ico     16, 32 and 48px PNGs from the icon.svg design
// Run: npm run icons
import fs from "node:fs";
import sharp from "sharp";

const BLUE = "#1F3FE0";
const WHITE = "#FAFAFA";
// The .7 mark (components/Mark.tsx), viewBox 0 0 64 64. Its ink spans
// x 8.57–55.43 and y 8–56, so it is centred on (32, 32) and 48 units tall.
const MARK =
  "M8.57 56V45.66H19.59V56Z M29.74 56Q29.74 44.85 33.93 34.81Q38.12 24.77 45.01 16.65H20V8H55.43V16.05Q50.42 21.72 47.01 27.71Q43.59 33.69 41.87 40.59Q40.15 47.48 40.15 56Z";
const INK = 48;

/** The mark scaled about the centre so its height is `share` of the square. */
const mark = (share) => {
  const s = +((64 * share) / INK).toFixed(4);
  return `<path transform="translate(32 32) scale(${s}) translate(-32 -32)" d="${MARK}" fill="${WHITE}"/>`;
};

const square = (share) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${BLUE}"/>
  ${mark(share)}
</svg>
`;

// The tab icon keeps the mark at its native size (48 of 64 units, 75%, not
// 70%): its top (8), baseline (56) and bar (8 units) then sit on whole
// pixels at 16, 32 and 48px, so the favicon is crisp instead of soft. The
// 0.57 nudge puts the dot's left edge on the grid too.
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="${BLUE}"/>
  <path transform="translate(-0.57 0)" d="${MARK}" fill="${WHITE}"/>
</svg>
`;
fs.writeFileSync("app/icon.svg", icon);

const png = (source, size) =>
  sharp(Buffer.from(source), { density: (72 * size) / 64 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

fs.writeFileSync("app/apple-icon.png", await png(square(0.6), 180));

// ICO with PNG entries (supported by every current browser and Windows).
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((size) => png(icon, size)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(size, at);
  header.writeUInt8(size, at + 1);
  header.writeUInt16LE(1, at + 4); // planes
  header.writeUInt16LE(32, at + 6); // bits per pixel
  header.writeUInt32LE(images[i].length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += images[i].length;
});
fs.writeFileSync("app/favicon.ico", Buffer.concat([header, ...images]));

if (process.env.ICON_PREVIEW) {
  for (const size of sizes) fs.writeFileSync(`${process.env.ICON_PREVIEW}/icon-${size}.png`, await png(icon, size));
}
console.log("wrote app/icon.svg, app/apple-icon.png, app/favicon.ico (16, 32, 48)");
