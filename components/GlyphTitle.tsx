import type { CSSProperties } from "react";
import type { GlyphPoint, GlyphWord } from "@/lib/glyphs/types";
import styles from "./GlyphTitle.module.css";

/** Vertical extent of the viewBox, font units (y-up). */
const TOP = 790;
const BOTTOM = -90;
const HEIGHT = TOP - BOTTOM;

const GUIDES = [
  { label: "ascender", y: 710 },
  { label: "x-height", y: 534 },
  { label: "baseline", y: 0 },
];

const FG = "#E4E6EA";
const MUTED = "#71849a";

const mid = (a: GlyphPoint, b: GlyphPoint) => ({
  x: (a.x + b.x) / 2,
  y: (a.y + b.y) / 2,
});

/** Handle lines: each off-curve point to its neighbours, using the implied
 *  on-curve midpoint when the neighbour is off-curve too. */
function handles(contours: GlyphPoint[][]) {
  const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (const contour of contours) {
    const n = contour.length;
    contour.forEach((p, i) => {
      if (p.onCurve) return;
      for (const q of [contour[(i - 1 + n) % n], contour[(i + 1) % n]]) {
        const end = q.onCurve ? q : mid(p, q);
        lines.push({ x1: p.x, y1: p.y, x2: end.x, y2: end.y });
      }
    });
  }
  return lines;
}

/**
 * A page title drawn from build-time glyph data (scripts/glyphs.mjs), with
 * type-construction guides. The two stems in `glyphs.stems` are locked to
 * --rule-1 and --rule-2 in pure CSS (see GlyphTitle.module.css).
 *
 * Every letter is solid; hovering one shows its construction.
 *
 * `decorative` hides the SVG from assistive tech, for when the heading's
 * accessible text is provided separately.
 */
export function GlyphTitle({
  glyphs,
  decorative = false,
}: {
  glyphs: GlyphWord;
  decorative?: boolean;
}) {
  const [a, b] = glyphs.stems;
  const vars = {
    "--glyph-w": glyphs.width,
    "--stem-a": a.x,
    "--stem-b": b.x,
  } as CSSProperties;

  return (
    <span className={styles.wrap} style={vars}>
      <svg
        className={styles.svg}
        viewBox={`0 ${-TOP} ${glyphs.width} ${HEIGHT}`}
        {...(decorative
          ? { "aria-hidden": true }
          : { role: "img", "aria-label": glyphs.word })}
      >
        <g transform="scale(1 -1)">
          <g className={styles.guides}>
            {GUIDES.map((g) => (
              <line
                key={g.label}
                x1={-40000}
                x2={40000}
                y1={g.y}
                y2={g.y}
                stroke="#2b323c"
                strokeWidth={1}
                strokeDasharray="4 5"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>

          <g className={styles.word}>
            {glyphs.letters.map((letter, i) => {
              const points = letter.contours.flat();
              return (
                <g key={i} className={styles.letter}>
                  <rect
                    className={styles.hit}
                    x={letter.x}
                    y={BOTTOM}
                    width={letter.advance}
                    height={HEIGHT}
                    fill="transparent"
                  />
                  <path className={styles.fill} d={letter.d} fill={FG} />
                  <g className={styles.construction}>
                    <path
                      d={letter.d}
                      fill="none"
                      stroke={FG}
                      strokeWidth={1.25}
                      vectorEffect="non-scaling-stroke"
                    />
                    <g className={styles.detail}>
                      {handles(letter.contours).map((l, j) => (
                        <line
                          key={j}
                          {...l}
                          stroke={MUTED}
                          strokeWidth={1}
                          vectorEffect="non-scaling-stroke"
                        />
                      ))}
                      {points.map((p, j) =>
                        p.onCurve ? (
                          <rect
                            key={j}
                            x={p.x - 12}
                            y={p.y - 12}
                            width={24}
                            height={24}
                            fill={FG}
                          />
                        ) : (
                          <circle
                            key={j}
                            cx={p.x}
                            cy={p.y}
                            r={10}
                            fill="#0b0d10"
                            stroke="#BCC2CA"
                            strokeWidth={1}
                            vectorEffect="non-scaling-stroke"
                          />
                        ),
                      )}
                    </g>
                  </g>
                </g>
              );
            })}
          </g>
        </g>
      </svg>

      {GUIDES.map((g) => (
        <span
          key={g.label}
          className={styles.label}
          style={{ top: `${((TOP - g.y) / HEIGHT) * 100}%` }}
          data-label={g.label}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
