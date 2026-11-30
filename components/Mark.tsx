export function Mark({ size = 20 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="8" y="44" width="9" height="9" />
      <path d="M24 11 H56 V19 L37 53 H27.5 L45.5 19 H24 Z" />
    </svg>
  );
}
