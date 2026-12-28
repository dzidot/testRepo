interface CompassMarkProps {
  className?: string;
}

/** Subtle geometric compass-and-leaf brand mark for Wander Bliss */
export function CompassMark({ className = 'h-7 w-7' }: CompassMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="18"
        cy="18"
        r="15.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.9"
      />
      <circle
        cx="18"
        cy="18"
        r="11.5"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 3"
        strokeOpacity="0.55"
      />
      {/* Stylized leaf/compass needle pointing NE */}
      <path
        d="M23.5 12.5 L19.6 19.6 L12.5 23.5 L16.4 16.4 Z"
        fill="#D97B29"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="1.4" fill="currentColor" />
    </svg>
  );
}
