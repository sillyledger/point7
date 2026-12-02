import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Shared Open Graph / Twitter card (1200×630), rendered with next/og at build
 * time. Fonts come from the `geist` package — the same Geist files the glyph
 * script reads — never system fonts.
 */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const W = ogSize.width;

// Same geometry as the site: a 1100px content area with the two lines at
// --rule-1 / --rule-2 (globals.css).
const CONTENT = 1100;
const LEFT = (W - CONTENT) / 2;
const RULE_1 = 31.0293;
const RULE_2 = 72.9719;

// Light mode, from the style guide (globals.css).
const BG = "#FAFAFA"; // --bg
const LINE = "#EDEDEF"; // --line-soft
const GUIDE = "#D4D4D8"; // --guide
const TEXT = "#111113"; // --ink-900
const MUTED = "#9A9AA3"; // --ink-400

// Geist vertical metrics (font units, 1000 UPM): hhea ascent 1005 / descent
// 295. With lineHeight 1 the baseline sits (1 − 1.3) / 2 + 1.005 = 0.855em
// below the top of the text box.
const BASELINE_EM = 0.855;
const ASCENDER = 0.71; // cap height / ascender guide, as on the site heroes
const X_HEIGHT = 0.534;

const MAX_FONT_SIZE = 220;
const BASELINE_Y = 410;
// Room for the word: the content area minus the point, its gap and the
// guide labels on the right.
const WORD_ROOM = CONTENT - 36 - 14 - 90;

const fontDir = join(process.cwd(), "node_modules/geist/dist/fonts");
let fonts: Promise<Buffer[]> | undefined;
function loadFonts() {
  fonts ??= Promise.all([
    readFile(join(fontDir, "geist-sans/Geist-SemiBold.ttf")),
    readFile(join(fontDir, "geist-sans/Geist-Bold.ttf")),
    readFile(join(fontDir, "geist-mono/GeistMono-Regular.ttf")),
  ]);
  return fonts;
}

function DashedGuide({ y, label }: { y: number; label: string }) {
  // One positioned box per guide (Satori drops fragment siblings): the label
  // sits right-aligned just above the dashed line at the box's bottom.
  const lineY = Math.round(y);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: lineY - 28,
        width: W,
        height: 29,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          marginRight: LEFT,
          fontFamily: "Geist Mono",
          fontSize: 16,
          lineHeight: 1,
          color: MUTED,
        }}
      >
        {label}
      </div>
      <svg width={W} height={2} viewBox={`0 0 ${W} 2`}>
        <line x1={0} x2={W} y1={1} y2={1} stroke={GUIDE} strokeWidth={1.5} strokeDasharray="6 7" />
      </svg>
    </div>
  );
}

/**
 * @param word       Page word, e.g. "media". `null` renders the site default:
 *                   "POINT 7" in Geist Bold, matching the homepage hero.
 * @param wordWidth  The word's width in font units (glyph data `width`, with
 *                   the same -45 tracking). Long words scale down from 220px
 *                   so they end clear of the guide labels.
 */
export async function renderOg(word: string | null, wordWidth?: number) {
  const FONT_SIZE = wordWidth
    ? Math.min(MAX_FONT_SIZE, Math.floor((WORD_ROOM * 1000) / wordWidth))
    : MAX_FONT_SIZE;
  const [semiBold, bold, mono] = await loadFonts();
  const home = word === null;
  const text = home ? "POINT 7" : word.toLowerCase();
  const top = BASELINE_Y - BASELINE_EM * FONT_SIZE;
  const point = Math.round(FONT_SIZE * ASCENDER * 0.23); // as in the .7 mark

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          background: BG,
        }}
      >
        {[RULE_1, RULE_2].map((r) => (
          <div
            key={r}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: Math.round(LEFT + (CONTENT * r) / 100),
              width: 1,
              background: LINE,
            }}
          />
        ))}

        <DashedGuide y={BASELINE_Y - ASCENDER * FONT_SIZE} label="ascender" />
        <DashedGuide y={BASELINE_Y - X_HEIGHT * FONT_SIZE} label="x-height" />
        <DashedGuide y={BASELINE_Y} label="baseline" />

        {/* .7 mark (components/Mark.tsx) */}
        <svg
          width={48}
          height={48}
          viewBox="0 0 64 64"
          style={{ position: "absolute", left: LEFT - 6, top: 44 }}
        >
          <path
            fill={TEXT}
            d="M8.57 56V45.66H19.59V56Z M29.74 56Q29.74 44.85 33.93 34.81Q38.12 24.77 45.01 16.65H20V8H55.43V16.05Q50.42 21.72 47.01 27.71Q43.59 33.69 41.87 40.59Q40.15 47.48 40.15 56Z"
          />
        </svg>
        <div
          style={{
            position: "absolute",
            right: LEFT,
            top: 54,
            fontFamily: "Geist Mono",
            fontSize: 22,
            color: MUTED,
          }}
        >
          point7.be
        </div>

        {/* A square point on the baseline, as in the .7 mark. */}
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: BASELINE_Y - point,
            width: point,
            height: point,
            background: TEXT,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: LEFT + point + 14,
            top,
            fontFamily: "Geist",
            fontWeight: home ? 700 : 600,
            fontSize: FONT_SIZE,
            lineHeight: 1,
            letterSpacing: home ? "-0.05em" : "-0.045em",
            color: TEXT,
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: semiBold, weight: 600, style: "normal" },
        { name: "Geist", data: bold, weight: 700, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
