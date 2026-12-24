import styles from "./roadmap.module.css";
import { formatDate } from "@/lib/docs";
import type { Card } from "@/lib/roadmaps";

/** Roadmap items as plain rows: title, note, then the label and ship date. */
export function CardList({ cards }: { cards: Card[] }) {
  return (
    <ul className={styles.list}>
      {cards.map((card) => (
        <li key={card.id} className={styles.item}>
          <h3 className={styles.title}>{card.title}</h3>
          {card.note && <p className={styles.note}>{card.note}</p>}
          {(card.label || card.shippedAt) && (
            <p className={`label ${styles.meta}`}>
              {card.label && <span>{card.label}</span>}
              {card.status === "shipped" && card.shippedAt && (
                <time dateTime={card.shippedAt}>{formatDate(card.shippedAt)}</time>
              )}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
