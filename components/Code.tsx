import type { CodeLine, TokenKind } from "@/lib/absurd";

const colors: Record<TokenKind, string> = {
  comment: "#71849a",
  string: "#8fb8e8",
  keyword: "#BCC2CA",
  plain: "#E4E6EA",
};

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
          <span key={i} style={{ display: "block" }}>
            {line.length === 0
              ? " "
              : line.map((token, j) => (
                  <span key={j} style={{ color: colors[token.kind] }}>
                    {token.text}
                  </span>
                ))}
          </span>
        ))}
      </code>
    </pre>
  );
}
