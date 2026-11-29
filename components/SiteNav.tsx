import Link from "next/link";
import { Mark } from "./Mark";
import styles from "./SiteNav.module.css";

const links = [
  { href: "#thesis", label: "Thesis" },
  { href: "#studio", label: "Studio" },
  { href: "#media", label: "Media" },
  { href: "#absurdity", label: "Absurdity" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header className={styles.bar}>
      <Link className={styles.brand} href="/" aria-label="Point7 home">
        <Mark />
        <span>POINT7</span>
      </Link>
      <nav aria-label="Main">
        <ul className={styles.tabs}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
