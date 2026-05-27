interface IconProps {
  size?: number;
  color?: string;
}

export function TermostatoIcon({ size = 32, color = '#FF8A65' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Termostato"
      role="img"
    >
      <circle cx="16" cy="16" r="14" fill="none" stroke={color} strokeWidth="2" />
      <line x1="16" y1="9" x2="16" y2="18" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="21" r="3" fill={color} />
    </svg>
  );
}
