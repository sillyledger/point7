export function Mark({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      <rect x="1" y="1" width="6" height="6" rx="1" fill="#f3f0e6" />
      <rect x="9" y="1" width="6" height="6" rx="1" fill="#f3f0e6" />
      <rect
        x="17"
        y="1"
        width="6"
        height="6"
        rx="1"
        fill="rgba(243,240,230,.55)"
      />
      <rect x="13" y="9" width="6" height="6" rx="1" fill="#f3f0e6" />
      <rect x="9" y="17" width="6" height="6" rx="1" fill="#f3f0e6" />
    </svg>
  );
}
