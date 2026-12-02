import type { CodeLine } from "@/lib/absurd";
import styles from "./Code.module.css";

/**
 * A code snippet. Token colours come from Code.module.css (the dark code
 * panel palette); a parent can flatten them, e.g. the light card snippets.
 */
export function Code({
  lines,
  className,
}: {
  lines: CodeLine[];
  className?: string;
}) {
  return (
    <pre className={className}>
      <code>
        {lines.map((line, i) => (
          <span key={i} className={styles.line}>
            {line.length === 0
              ? " "
              : line.map((token, j) => (
                  <span key={j} className={styles[token.kind]}>
                    {token.text}
                  </span>
                ))}
          </span>
        ))}
      </code>
    </pre>
  );
}
