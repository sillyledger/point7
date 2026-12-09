import type { ReactNode } from "react";

const INLINE_LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

/**
 * Renders [label](url) inline in text. Only http(s) URLs are accepted;
 * point7.be links stay in the same tab, everything else opens in a new one.
 */
export function InlineLinks({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INLINE_LINK)) {
    const at = match.index ?? 0;
    if (at > cursor) nodes.push(text.slice(cursor, at));

    const label = match[1];
    const href = match[2];
    const external = !href.startsWith("https://point7.be/");
    nodes.push(
      <a
        key={`${label}-${at}`}
        href={href}
        className="link"
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {label}
      </a>,
    );
    cursor = at + match[0].length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}
