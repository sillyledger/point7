"use client";

import { useLayoutEffect, useRef } from "react";
import styles from "./home.module.css";

/* Share of the viewport for the visible glyphs: 2% in from the left,
   84% wide. */
const LEFT = 0.02;
const SPAN = 0.84;
/* ...unless that makes the cap height more than 30% of the window height. */
const MAX_CAP = 0.3;
const GUIDES = ["cap height", "x-height", "baseline"] as const;
/* Canvas measurements run at a large size and are scaled, for precision. */
const PROBE = 1000;

/**
 * POINT 7 on the homepage, sized from the viewport: the ink of the P to the
 * ink of the 7 spans 84vw, starting at 2vw, capped so the cap height stays at
 * or under 30% of window.innerHeight (whichever is smaller). The CSS ships a close first guess
 * (from Geist Bold's metrics); after fonts load this measures the real
 * rendered glyphs and refits, again on every resize. The dashed guides are
 * placed from the same measured metrics.
 */
export function PointSeven() {
  const metricRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const baselineRef = useRef<HTMLSpanElement>(null);
  const guideRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    const metric = metricRef.current!;
    const title = titleRef.current!;
    const text = textRef.current!;
    const baseline = baselineRef.current!;
    const ctx = document.createElement("canvas").getContext("2d")!;

    // Viewport x of the left edge of the character at `index` in the text.
    const charLeft = (index: number) => {
      const range = document.createRange();
      range.setStart(text.firstChild!, index);
      range.setEnd(text.firstChild!, index + 1);
      return range.getBoundingClientRect().left;
    };

    const measure = () => {
      const cs = getComputedStyle(title);
      const fs = parseFloat(cs.fontSize);
      ctx.font = `${cs.fontWeight} ${PROBE}px ${cs.fontFamily}`;
      const k = fs / PROBE;
      const p = ctx.measureText("P");
      const seven = ctx.measureText("7");
      const content = text.textContent!;
      // Ink edges: the P's left side bearing, the 7's right ink edge. The 7's
      // left comes from the DOM, so every advance, kern and the letter-spacing
      // (trailing one included) is the browser's own.
      const inkLeft = charLeft(0) - p.actualBoundingBoxLeft * k;
      const inkRight = charLeft(content.length - 1) + seven.actualBoundingBoxRight * k;
      return { fs, k, inkLeft, inkRight };
    };

    const fit = () => {
      const vw = document.documentElement.clientWidth;
      // Twice: the first pass scales linearly, the second absorbs rounding.
      for (let pass = 0; pass < 2; pass++) {
        const { fs, k, inkLeft, inkRight } = measure();
        const cap = ctx.measureText("H").actualBoundingBoxAscent * k;
        const next = Math.min(
          (fs * SPAN * vw) / (inkRight - inkLeft),
          (fs * MAX_CAP * window.innerHeight) / cap,
        );
        metric.style.fontSize = `${next}px`;
        const shift = LEFT * vw - (inkLeft - title.getBoundingClientRect().left) * (next / fs);
        title.style.marginLeft = `${shift}px`;
      }

      // Guides from the measured baseline and the real cap and x heights.
      const { k } = measure();
      const top = metric.getBoundingClientRect().top;
      const base = baseline.getBoundingClientRect().top - top;
      const cap = ctx.measureText("H").actualBoundingBoxAscent * k;
      const x = ctx.measureText("x").actualBoundingBoxAscent * k;
      [base - cap, base - x, base].forEach((y, i) => {
        const guide = guideRefs.current[i];
        if (guide) guide.style.top = `${y}px`;
      });
      // The block ends on the baseline, so the gap below starts there.
      title.style.marginBottom = `${base - title.getBoundingClientRect().height}px`;
    };

    fit();
    let alive = true;
    document.fonts.ready.then(() => alive && fit());
    document.fonts.addEventListener("loadingdone", fit);
    // Refit when the window changes size in either direction.
    window.addEventListener("resize", fit);
    return () => {
      alive = false;
      document.fonts.removeEventListener("loadingdone", fit);
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <section className={styles.stage} id="top">
      <div ref={metricRef} className={styles.metric}>
        {GUIDES.map((label, i) => (
          <span
            key={label}
            ref={(el) => {
              guideRefs.current[i] = el;
            }}
            className={styles.guide}
            data-guide={label}
            aria-hidden="true"
          >
            <span className={styles.guideLabel} data-label={label} />
          </span>
        ))}
        <h1 ref={titleRef} className={styles.title}>
          <span ref={textRef}>POINT 7</span>
          <span ref={baselineRef} className={styles.baseline} aria-hidden="true" />
        </h1>
      </div>
    </section>
  );
}
