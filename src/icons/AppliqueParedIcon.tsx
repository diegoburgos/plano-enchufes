interface IconProps {
  size?: number;
  color?: string;
}

export function AppliqueParedIcon({ size = 32, color = '#FFCA28' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Aplique de pared"
      role="img"
    >
      <line x1="2" y1="24" x2="30" y2="24" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 6 24 A 10 10 0 0 1 26 24" fill="none" stroke={color} strokeWidth="2" />
      <line x1="9" y1="18" x2="23" y2="18" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="11" y1="14" x2="21" y2="14" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
