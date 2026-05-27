interface IconProps {
  size?: number;
  color?: string;
}

export function EnchufeIcon({ size = 32, color = '#4FC3F7' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Enchufe"
      role="img"
    >
      <circle cx="16" cy="16" r="14" fill="none" stroke={color} strokeWidth="2" />
      <line x1="12" y1="10" x2="12" y2="22" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="20" y1="10" x2="20" y2="22" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
