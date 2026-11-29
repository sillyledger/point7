export function Mark({ size = 42 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={(size * 56) / 66}
      viewBox="0 0 66 56"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      <path d="M1 52 L7 52 L7 28 Z" fill="#f3f0e6" />
      <path d="M10 52 V10 A6 6 0 0 1 16 4 V52 Z" fill="#f3f0e6" />
      <path d="M19 4 H34 V10 H25 V52 H19 Z" fill="#f3f0e6" />
      <path
        d="M28 4 H34 V52 H28 Z M29 46 H33 V52 H29 Z"
        fill="#f3f0e6"
        fillRule="evenodd"
      />
      <rect x="37" y="4" width="6" height="48" fill="#f3f0e6" />
      <path d="M46 4 H52 V46 A6 6 0 0 1 46 52 Z" fill="#f3f0e6" />
      <path d="M55 4 H61 L55 30 Z" fill="rgba(243,240,230,.55)" />
    </svg>
  );
}
