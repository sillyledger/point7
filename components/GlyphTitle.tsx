import type { CSSProperties } from "react";
import type { GlyphPoint, GlyphWord } from "@/lib/glyphs/types";
import styles from "./GlyphTitle.module.css";

/** Ascender guide (font units, y-up). The viewBox top sits just above it,
 *  with a little room for the i dot. */
const ASCENDER = 710;
const TOP = 720;

const GUIDES = [
  { label: "ascender", y: ASCENDER },
  { label: "x-height", y: 534 },
  { label: "baseline", y: 0 },
];

/** Words wider than this (font units) leave no room for the right-aligned
 *  guide labels at the `display` size, so the labels are left out. */
const LABEL_ROOM = 5200;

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
 * A hero word drawn from build-time glyph data (scripts/glyphs.mjs) at the
 * `display` size, with dashed ascender / x-height / baseline guides running
 * edge to edge. The first letter's ink starts at the container's left edge.
 * Every letter is solid; hovering one (desktop) shows its construction.
 *
 * `decorative` hides the SVG from assistive tech, for when the heading's
 * accessible text is provided separately.
 */
export function GlyphTitle({
  glyphs,
  decorative = false,
  wireframeIndex,
}: {
  glyphs: GlyphWord;
  decorative?: boolean;
  /** Letter index to draw in construction mode instead of solid. */
  wireframeIndex?: number;
}) {
  const all = glyphs.letters.flatMap((l) => l.contours.flat());
  const first = glyphs.letters[0].contours.flat();
  // Start the box at the first letter's ink, not its origin.
  const left = first.length ? Math.min(...first.map((p) => p.x)) : 0;
  // Round letters overshoot the baseline by ~12 units; descenders go lower.
  const bottom = Math.min(-12, ...all.map((p) => p.y));
  const width = glyphs.width - left;
  const height = TOP - bottom;
  const showLabels = glyphs.width <= LABEL_ROOM;

  return (
    <span className={styles.wrap} style={{ "--glyph-w": width } as CSSProperties}>
      <svg
        className={styles.svg}
        viewBox={`${left} ${-TOP} ${width} ${height}`}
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
                <g
                  key={i}
                  className={styles.letter}
                  data-wireframe={i === wireframeIndex ? "" : undefined}
                >
                  <rect
                    className={styles.hit}
                    x={letter.x}
                    y={bottom}
                    width={letter.advance}
                    height={height}
                    fill="transparent"
                  />
                  <path className={styles.fill} d={letter.d} />
                  <g className={styles.construction}>
                    <path
                      className={styles.outline}
                      d={letter.d}
                      strokeWidth={1.25}
                      vectorEffect="non-scaling-stroke"
                    />
                    <g className={styles.detail}>
                      {handles(letter.contours).map((l, j) => (
                        <line
                          key={j}
                          {...l}
                          className={styles.handle}
                          strokeWidth={1}
                          vectorEffect="non-scaling-stroke"
                        />
                      ))}
                      {points.map((p, j) =>
                        p.onCurve ? (
                          <rect
                            key={j}
                            className={styles.on}
                            x={p.x - 12}
                            y={p.y - 12}
                            width={24}
                            height={24}
                          />
                        ) : (
                          <circle
                            key={j}
                            className={styles.off}
                            cx={p.x}
                            cy={p.y}
                            r={10}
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

      {showLabels &&
        GUIDES.map((g) => (
          <span
            key={g.label}
            className={styles.label}
            style={{ top: `${((TOP - g.y) / height) * 100}%` }}
            data-label={g.label}
            aria-hidden="true"
          />
        ))}
    </span>
  );
}
