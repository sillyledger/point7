"use client";

import { useEffect, useRef } from "react";
import styles from "@/app/page.module.css";

export function Rule() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function place() {
      const rule = ref.current;
      const page = rule?.parentElement;
      const h1 = page?.querySelector("h1");
      if (!rule || !page || !h1) return;

      const cs = getComputedStyle(h1);
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return;
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;

      const x =
        h1.getBoundingClientRect().left -
        page.getBoundingClientRect().left +
        ctx.measureText("PO").width +
        ctx.measureText("I").width / 2;

      rule.style.left = `${x}px`;
    }

    place();
    if (document.fonts?.ready) document.fonts.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  return <div ref={ref} className={styles.vrule} aria-hidden="true" />;
}
