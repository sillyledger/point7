export function Mark({ size = 20 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8.57 56V45.66H19.59V56Z M29.74 56Q29.74 44.85 33.93 34.81Q38.12 24.77 45.01 16.65H20V8H55.43V16.05Q50.42 21.72 47.01 27.71Q43.59 33.69 41.87 40.59Q40.15 47.48 40.15 56Z" />
    </svg>
  );
}
