"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { percentages, type Audience as Data } from "@/lib/podcast-audience";
import styles from "./audience.module.css";

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

const dayNumber = (iso: string) => Date.parse(iso) / 86_400_000;

/** "27 november", or "27 november 2026" with the year. */
function longDate(iso: string, year = true) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}${year ? ` ${y}` : ""}`;
}

function longRange(start: string, end: string) {
  if (start === end) return longDate(end);
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  return `${longDate(start, !sameYear)} – ${longDate(end)}`;
}

const count = (value: number | null) =>
  value === null ? "–" : value.toLocaleString("en-US");

/**
 * Followers per show, standing in the same columns as the shelf above, with
 * the total under the exception. Pointing at any chart reads all five on that
 * day. Only days with saved numbers can be picked, like in the dashboard.
 */
export function Audience({
  data,
  names,
  plex,
}: {
  data: Data;
  /** Show names by slug, as set on the shelf. */
  names: Record<string, string>;
  plex: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);

  const { days, platforms } = data;
  const last = days.length - 1;
  // A refresh can leave fewer days than the one picked.
  const active = picked === null ? null : Math.min(picked, last);
  const shown = active ?? last;

  const first = dayNumber(data.start);
  const span = Math.max(dayNumber(data.end) - first, 1);
  const position = days.map((day) => (dayNumber(day.date) - first) / span);

  const totals = days.map((day) =>
    day.followers.reduce<number>((sum, v) => sum + (v ?? 0), 0),
  );
  // One scale for all five, from 0 to just above the highest total.
  const top = Math.max(...totals, 1) * 1.04;

  const columns = [
    ...data.shows.map((show, i) => ({
      key: show.slug,
      name: names[show.slug] ?? show.slug,
      since: show.since,
      values: days.map((day) => day.followers[i]),
      total: false,
    })),
    {
      key: "total",
      name: "all followers",
      since: null,
      values: totals as (number | null)[],
      total: true,
    },
  ];

  function pick(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const at = (event.clientX - box.left) / box.width;
    let nearest = 0;
    position.forEach((x, i) => {
      if (Math.abs(x - at) < Math.abs(position[nearest] - at)) nearest = i;
    });
    setPicked(nearest);
  }
  const reset = () => setPicked(null);

  const shares = percentages(platforms.map((p) => p.followers));

  return (
    <section className={styles.audience} aria-labelledby="audience-title">
      <div className={`site-container ${styles.heading}`}>
        <h2 id="audience-title" className={styles.title}>
          audience
        </h2>
        <span className={styles.range}>
          {active === null
            ? longRange(data.start, data.end)
            : longDate(days[active].date)}
        </span>
      </div>

      <div className={`site-container ${styles.grid}`}>
        {columns.map((column) => (
          <div
            key={column.key}
            className={
              column.total ? `${styles.column} ${styles.total}` : styles.column
            }
          >
            <span className={styles.number}>{count(column.values[shown])}</span>
            <span className={styles.name}>
              {column.name}
              {column.since ? (
                <span className={styles.since}>
                  since {longDate(column.since, false)}
                </span>
              ) : null}
            </span>
            <div
              className={styles.chart}
              role="img"
              aria-label={`${column.name}: ${count(column.values[last])} followers on ${longDate(data.end)}`}
              onPointerDown={pick}
              onPointerMove={pick}
              onPointerLeave={reset}
              onPointerCancel={reset}
            >
              <Line position={position} values={column.values} top={top} />
              {active !== null ? (
                <i
                  className={styles.cursor}
                  style={{ left: `${position[active] * 100}%` }}
                />
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.row}>
        <div className={`site-container ${styles.platforms}`}>
          <div className={styles.bar} aria-hidden="true">
            {platforms.map((p) => (
              <i key={p.name} style={{ flexGrow: p.followers }} />
            ))}
          </div>
          <ul className={styles.labels}>
            {platforms.map((p, i) => (
              <li key={p.name} style={{ flexGrow: p.followers }}>
                <span className={styles.platform}>{p.name}</span>
                <span className={styles.share}>
                  {shares[i]}%{i === 0 ? " of followers" : ""}
                </span>
                <i
                  className={styles.ownBar}
                  style={{ width: `${shares[i]}%` }}
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`${styles.row} ${styles.contactRow}`}>
        <div className={`site-container ${styles.contact}`}>
          <p className={`${plex} ${styles.pitch}`}>
            Want to sponsor a show or work together? Ask for the full report.
          </p>
          <Link className={styles.report} href="/contact">
            get the full report
            {/* The shelf's arrow. */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M6.5 17.5 17.5 6.5M9 6.5h8.5V15" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * The line over its fill. Drawn in a 100 × 100 box stretched to the column, so
 * it needs no measuring; the stroke keeps its own width. Days without numbers
 * have no point, so the line runs straight across them.
 */
function Line({
  position,
  values,
  top,
}: {
  position: number[];
  values: (number | null)[];
  top: number;
}) {
  const points = values.flatMap((value, i) =>
    value === null
      ? []
      : [[+(position[i] * 100).toFixed(3), +(100 - (value / top) * 100).toFixed(3)]],
  );
  if (!points.length) return null;
  const line = `M${points.map((p) => p.join(" ")).join("L")}`;

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path
        className={styles.fill}
        d={`${line}L${points[points.length - 1][0]} 100L${points[0][0]} 100Z`}
      />
      <path className={styles.line} d={line} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
