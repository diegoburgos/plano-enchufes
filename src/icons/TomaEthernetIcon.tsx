interface IconProps {
  size?: number;
  color?: string;
}

export function TomaEthernetIcon({ size = 32, color = '#64B5F6' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Toma de ethernet"
      role="img"
    >
      <rect x="4" y="8" width="24" height="16" rx="3" fill="none" stroke={color} strokeWidth="2" />
      <line x1="10" y1="12" x2="10" y2="20" stroke={color} strokeWidth="1.5" />
      <line x1="14" y1="12" x2="14" y2="20" stroke={color} strokeWidth="1.5" />
      <line x1="18" y1="12" x2="18" y2="20" stroke={color} strokeWidth="1.5" />
      <line x1="22" y1="12" x2="22" y2="20" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}
