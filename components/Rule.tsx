"use client";

import { useEffect, useRef } from "react";
import styles from "@/app/page.module.css";

export function Rule() {
  const iRef = useRef<HTMLDivElement>(null);
  const sevenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function place() {
      const iRule = iRef.current;
      const sevenRule = sevenRef.current;
      const page = iRule?.parentElement;
      if (!iRule || !sevenRule || !page) return;
      const h1 = page.querySelector("h1");
      const iSpan = h1?.querySelector<HTMLElement>('[data-rule="i"]');
      const sevenSpan = h1?.querySelector<HTMLElement>('[data-rule="seven"]');

      if (!h1 || !iSpan || !sevenSpan) {
        // Pages without the POINT 7 hero: put each line on the left edge of
        // a [data-rule-line] anchor. A missing or hidden anchor hides its line.
        const anchors = page.querySelectorAll<HTMLElement>("[data-rule-line]");
        const left = page.getBoundingClientRect().left;
        [iRule, sevenRule].forEach((rule, n) => {
          const anchor = anchors[n];
          if (!anchor || anchor.getClientRects().length === 0) {
            rule.style.display = "none";
            return;
          }
          rule.style.display = "";
          rule.style.left = `${anchor.getBoundingClientRect().left - left}px`;
        });
        return;
      }

      const cs = getComputedStyle(h1);
      const fontSize = parseFloat(cs.fontSize) || 0;
      const letterSpacingPx = parseFloat(cs.letterSpacing) || 0;
      const pageLeft = page.getBoundingClientRect().left;

      // Center of the I (its box includes trailing letter-spacing).
      const i = iSpan.getBoundingClientRect();
      iRule.style.left = `${i.left - pageLeft + (i.width - letterSpacingPx) / 2}px`;

      // Right end of the 7's top bar.
      const seven = sevenSpan.getBoundingClientRect();
      sevenRule.style.left = `${
        seven.left - pageLeft + seven.width - letterSpacingPx - fontSize * 0.035
      }px`;
    }

    place();
    if (document.fonts?.ready) document.fonts.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  return (
    <>
      <div ref={iRef} className={styles.vrule} aria-hidden="true" />
      <div ref={sevenRef} className={styles.vrule} aria-hidden="true" />
    </>
  );
}
