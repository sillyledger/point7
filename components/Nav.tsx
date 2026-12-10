import Link from "next/link";
import styles from "./Nav.module.css";
import { Mark } from "@/components/Mark";
import { MobileMenu } from "@/components/MobileMenu";
import { navLinks, type NavKey } from "@/lib/nav";

export type { NavKey } from "@/lib/nav";

/**
 * `menuOnly` (homepage) hides the inline links at every width and always
 * shows the menu button and overlay instead.
 */
export function Nav({
  active,
  menuOnly = false,
}: {
  active?: NavKey;
  menuOnly?: boolean;
}) {
  return (
    <header className={menuOnly ? `${styles.nav} ${styles.menuOnly}` : styles.nav}>
      <div className={`site-container ${styles.inner}`}>
        <Link className={styles.logo} href="/" aria-label="Point7 home">
          <Mark size={34} />
        </Link>
        <nav className={styles.right} aria-label="Main">
          {navLinks.map((link) => {
            const isActive = link.key === active;
            return (
              <Link
                key={link.key}
                href={link.href}
                className={isActive ? `${styles.link} ${styles.active}` : styles.link}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <MobileMenu links={navLinks} active={active} always={menuOnly} />
      </div>
    </header>
  );
}
