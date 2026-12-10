"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { NavLink } from "@/lib/nav";
import styles from "./Nav.module.css";

function matches(link: NavLink, pathname: string) {
  return pathname === link.href || pathname.startsWith(`${link.href}/`);
}

/** Keys to open so the current route is visible in its section. */
function openKeysFor(
  links: readonly NavLink[],
  pathname: string,
  active: string | undefined,
): string[] {
  const keys: string[] = [];

  function walk(items: readonly NavLink[], parents: string[]) {
    for (const link of items) {
      const chain = [...parents, link.key];
      if (link.key === active || matches(link, pathname)) {
        keys.push(...chain);
      }
      if (link.children) walk(link.children, chain);
    }
  }

  walk(links, []);
  return [...new Set(keys)];
}

/**
 * The menu below 860px: a two-line button that opens a full-screen overlay
 * under the header bar. Sections with children get a toggle next to the link;
 * the current section opens automatically. Closes on a link tap, the × button,
 * Escape, a route change, or when the window grows to the desktop layout
 * (unless `always`, where the menu is the nav at every width).
 */
export function MobileMenu({
  links,
  active,
  always = false,
}: {
  links: readonly NavLink[];
  active?: string;
  always?: boolean;
}) {
  const pathname = usePathname();
  // Open only for the path it was opened on, so any route change closes it.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const [top, setTop] = useState(0);
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  const close = () => setOpenPath(null);

  function toggle() {
    if (open) return close();
    const header = buttonRef.current?.closest("header");
    setTop(Math.max(0, header?.getBoundingClientRect().bottom ?? 0));
    setOpenKeys(openKeysFor(links, pathname, active));
    setOpenPath(pathname);
  }

  function toggleKey(key: string, parents: string[]) {
    setOpenKeys((current) =>
      current.includes(key)
        ? current.filter((item) => item !== key)
        : [...new Set([...parents, key])],
    );
  }

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) buttonRef.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;

    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    const desktop = window.matchMedia("(min-width: 860px)");
    const onResize = () => desktop.matches && setOpenPath(null);
    document.addEventListener("keydown", onKey);
    if (!always) desktop.addEventListener("change", onResize);

    return () => {
      html.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open, always]);

  function renderItems(
    items: readonly NavLink[],
    depth = 0,
    parents: string[] = [],
  ) {
    return items.map((link, index) => {
      const hasChildren = Boolean(link.children?.length);
      const isOpen = openKeys.includes(link.key);
      const chain = [...parents, link.key];
      const isCurrent = matches(link, pathname) || link.key === active;
      const className =
        depth === 0
          ? styles.menuLink
          : depth === 1
            ? styles.subLink
            : styles.grandLink;

      return (
        <li key={link.key} className={depth === 0 ? styles.menuItem : styles.subItem}>
          <div className={styles.menuRow}>
            <Link
              ref={depth === 0 && index === 0 ? firstLinkRef : undefined}
              href={link.href}
              className={isCurrent ? `${className} ${styles.menuActive}` : className}
              aria-current={matches(link, pathname) ? "page" : undefined}
              onClick={close}
            >
              {link.label}
            </Link>
            {hasChildren && (
              <button
                type="button"
                className={styles.menuToggle}
                aria-label={`${isOpen ? "Collapse" : "Expand"} ${link.label}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-${link.key}`}
                onClick={() => toggleKey(link.key, parents)}
              >
                {isOpen ? "−" : "+"}
              </button>
            )}
          </div>
          {hasChildren && isOpen && (
            <ul
              id={`${id}-${link.key}`}
              className={depth === 0 ? styles.subList : styles.grandList}
            >
              {renderItems(link.children!, depth + 1, chain)}
            </ul>
          )}
        </li>
      );
    });
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={id}
        data-open={open || undefined}
        onClick={toggle}
      >
        <span className={styles.bar} aria-hidden="true" />
        <span className={styles.bar} aria-hidden="true" />
      </button>

      <div
        id={id}
        className={styles.overlay}
        data-open={open || undefined}
        style={{ top }}
        inert={!open}
      >
        <div className={`site-container ${styles.overlayInner}`}>
          <nav aria-label="Main">
            <ul className={styles.menuList}>{renderItems(links)}</ul>
          </nav>
          <p className={styles.places}>🇧🇪 🇬🇧 🇹🇼 TAICHUNG · LONDON</p>
        </div>
      </div>
    </>
  );
}
