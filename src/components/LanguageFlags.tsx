interface FlagIconProps {
  className?: string;
}

export function UsFlagIcon({ className }: FlagIconProps) {
  return (
    <svg
      viewBox="0 0 28 20"
      width="20"
      height="14"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="28" height="20" rx="2" fill="#FFFFFF" />
      <rect y="0" width="28" height="1.54" fill="#B22234" />
      <rect y="3.08" width="28" height="1.54" fill="#B22234" />
      <rect y="6.15" width="28" height="1.54" fill="#B22234" />
      <rect y="9.23" width="28" height="1.54" fill="#B22234" />
      <rect y="12.31" width="28" height="1.54" fill="#B22234" />
      <rect y="15.38" width="28" height="1.54" fill="#B22234" />
      <rect y="18.46" width="28" height="1.54" fill="#B22234" />
      <rect width="12.2" height="10.77" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        <circle cx="2.1" cy="2" r="0.6" />
        <circle cx="4.5" cy="2" r="0.6" />
        <circle cx="6.9" cy="2" r="0.6" />
        <circle cx="9.3" cy="2" r="0.6" />
        <circle cx="3.3" cy="3.8" r="0.6" />
        <circle cx="5.7" cy="3.8" r="0.6" />
        <circle cx="8.1" cy="3.8" r="0.6" />
        <circle cx="10.5" cy="3.8" r="0.6" />
        <circle cx="2.1" cy="5.6" r="0.6" />
        <circle cx="4.5" cy="5.6" r="0.6" />
        <circle cx="6.9" cy="5.6" r="0.6" />
        <circle cx="9.3" cy="5.6" r="0.6" />
        <circle cx="3.3" cy="7.4" r="0.6" />
        <circle cx="5.7" cy="7.4" r="0.6" />
        <circle cx="8.1" cy="7.4" r="0.6" />
        <circle cx="10.5" cy="7.4" r="0.6" />
        <circle cx="2.1" cy="9.2" r="0.6" />
        <circle cx="4.5" cy="9.2" r="0.6" />
        <circle cx="6.9" cy="9.2" r="0.6" />
        <circle cx="9.3" cy="9.2" r="0.6" />
      </g>
    </svg>
  );
}

export function EsFlagIcon({ className }: FlagIconProps) {
  return (
    <svg
      viewBox="0 0 28 20"
      width="20"
      height="14"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="28" height="20" rx="2" fill="#AA151B" />
      <rect y="5" width="28" height="10" fill="#F1BF00" />
      <rect x="6.5" y="7.2" width="3.4" height="5.2" rx="0.8" fill="#AA151B" />
      <rect x="7.3" y="8" width="1.8" height="3.2" rx="0.4" fill="#F1BF00" />
    </svg>
  );
}
