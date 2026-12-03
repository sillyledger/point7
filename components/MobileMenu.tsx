"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./Nav.module.css";

type MenuLink = { key: string; href: string; label: string };

/**
 * The menu below 860px: a two-line button that opens a full-screen overlay
 * under the header bar. Closes on a link tap, the × button, Escape, a route
 * change, or when the window grows to the desktop layout (unless `always`,
 * where the menu is the nav at every width).
 */
export function MobileMenu({
  links,
  active,
  always = false,
}: {
  links: readonly MenuLink[];
  active?: string;
  always?: boolean;
}) {
  const pathname = usePathname();
  // Open only for the path it was opened on, so any route change closes it.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [top, setTop] = useState(0);
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  const close = () => setOpenPath(null);

  function toggle() {
    if (open) return close();
    // Start the overlay right under the header bar.
    const header = buttonRef.current?.closest("header");
    setTop(Math.max(0, header?.getBoundingClientRect().bottom ?? 0));
    setOpenPath(pathname);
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
            <ul className={styles.menuList}>
              {links.map((link, i) => {
                const isActive = link.key === active;
                return (
                  <li key={link.key}>
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      className={
                        isActive
                          ? `${styles.menuLink} ${styles.menuActive}`
                          : styles.menuLink
                      }
                      aria-current={isActive ? "page" : undefined}
                      onClick={close}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <p className={styles.places}>🇧🇪 🇬🇧 🇹🇼 TAICHUNG · LONDON</p>
        </div>
      </div>
    </>
  );
}
