import Link from "next/link";
import styles from "./Nav.module.css";
import { Mark } from "@/components/Mark";
import { MobileMenu } from "@/components/MobileMenu";

const links = [
  { key: "about", href: "/about", label: "about" },
  { key: "studio", href: "/studio", label: "studio" },
  { key: "media", href: "/media", label: "media" },
  { key: "absurd", href: "/absurd", label: "absurd" },
  { key: "contact", href: "/contact", label: "contact" },
] as const;

export type NavKey = (typeof links)[number]["key"];

export function Nav({ active }: { active?: NavKey }) {
  return (
    <header className={styles.nav}>
      <div className={`site-container ${styles.inner}`}>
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
        </nav>
        <MobileMenu links={links} active={active} />
      </div>
    </header>
  );
}
