"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import type { NavLink } from "@/lib/nav";
import styles from "./Nav.module.css";

/** The inline nav at 860px and up. Sections with children get a small panel. */
export function DesktopNav({
  links,
  active,
}: {
  links: readonly NavLink[];
  active?: string;
}) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const id = useId();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenKey(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function renderChildren(items: readonly NavLink[], depth = 0) {
    return (
      <ul className={depth === 0 ? styles.dropList : styles.dropNested}>
        {items.map((link) => {
          const hasChildren = Boolean(link.children?.length);
          const isCurrent = link.key === active;
          return (
            <li key={link.key} className={styles.dropItem}>
              <Link
                href={link.href}
                className={
                  isCurrent ? `${styles.dropLink} ${styles.dropActive}` : styles.dropLink
                }
                onClick={() => setOpenKey(null)}
              >
                {link.label}
                {hasChildren ? <span className={styles.dropPlus}>+</span> : null}
              </Link>
              {hasChildren && renderChildren(link.children!, depth + 1)}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <nav className={styles.right} aria-label="Main">
      {links.map((link) => {
        const hasChildren = Boolean(link.children?.length);
        const isOpen = openKey === link.key;
        const isActive = link.key === active;

        return (
          <div
            key={link.key}
            className={styles.navItem}
            onMouseEnter={() => hasChildren && setOpenKey(link.key)}
            onMouseLeave={() => hasChildren && setOpenKey(null)}
            onFocus={() => hasChildren && setOpenKey(link.key)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setOpenKey(null);
              }
            }}
          >
            <div className={styles.navRow}>
              <Link
                href={link.href}
                className={isActive ? `${styles.link} ${styles.active}` : styles.link}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setOpenKey(null)}
              >
                {link.label}
              </Link>
              {hasChildren && (
                <button
                  type="button"
                  className={styles.navToggle}
                  aria-label={`${isOpen ? "Collapse" : "Expand"} ${link.label}`}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${link.key}`}
                  onClick={() => setOpenKey(isOpen ? null : link.key)}
                >
                  {isOpen ? "−" : "+"}
                </button>
              )}
            </div>
            {hasChildren && isOpen && (
              <div id={`${id}-${link.key}`} className={styles.dropdown}>
                {renderChildren(link.children!)}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
