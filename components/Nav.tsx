import Link from "next/link";
import styles from "./Nav.module.css";
import { Mark } from "@/components/Mark";

const links = [
  { key: "absurd", href: "/absurd", label: "absurd" },
  { key: "contact", href: "/contact", label: "contact" },
] as const;

export type NavKey = (typeof links)[number]["key"];

export function Nav({ active }: { active?: NavKey }) {
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link className={styles.logo} href="/" aria-label="Point 7 home">
          <Mark size={34} />
        </Link>
        <nav className={styles.right} aria-label="Main">
          {links.map((link) => {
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
          <a className={styles.mail} href="mailto:p@point7.be">
            p@point7.be
          </a>
        </nav>
      </div>
    </header>
  );
}
