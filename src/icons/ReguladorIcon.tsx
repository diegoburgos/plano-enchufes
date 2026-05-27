interface IconProps {
  size?: number;
  color?: string;
}

export function ReguladorIcon({ size = 32, color = '#FFD54F' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Regulador de luz"
      role="img"
    >
      <circle cx="16" cy="16" r="14" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="16" cy="16" r="5" fill="none" stroke={color} strokeWidth="1.5" />
      <line x1="16" y1="16" x2="16" y2="6" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M 6 22 A 11 11 0 0 0 26 22"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
