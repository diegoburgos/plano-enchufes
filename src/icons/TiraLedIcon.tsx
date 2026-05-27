interface IconProps {
  size?: number;
  color?: string;
}

export function TiraLedIcon({ size = 32, color = '#FFA726' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Tira LED"
      role="img"
    >
      <rect x="2" y="12" width="28" height="8" rx="2" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="7" cy="16" r="1.5" fill={color} />
      <circle cx="13" cy="16" r="1.5" fill={color} />
      <circle cx="19" cy="16" r="1.5" fill={color} />
      <circle cx="25" cy="16" r="1.5" fill={color} />
    </svg>
  );
}
