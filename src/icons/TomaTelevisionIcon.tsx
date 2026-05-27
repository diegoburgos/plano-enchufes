interface IconProps {
  size?: number;
  color?: string;
}

export function TomaTelevisionIcon({ size = 32, color = '#F06292' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Toma de televisión"
      role="img"
    >
      <circle cx="16" cy="16" r="14" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="16" cy="16" r="4" fill="none" stroke={color} strokeWidth="2" />
      <line x1="16" y1="4" x2="16" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
