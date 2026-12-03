/**
 * The ↗ icon as a drawn line, not a character: iOS Safari renders "↗" as an
 * emoji tile. Takes the surrounding text colour.
 */
export function ArrowUpRight() {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      <path d="M4 12L12 4" />
      <path d="M5 4H12V11" />
    </svg>
  );
}
