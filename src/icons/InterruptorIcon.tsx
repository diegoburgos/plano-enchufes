interface IconProps {
  size?: number;
  color?: string;
}

export function InterruptorIcon({ size = 32, color = '#81C784' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Interruptor"
      role="img"
    >
      <circle cx="16" cy="16" r="14" fill="none" stroke={color} strokeWidth="2" />
      <line x1="16" y1="22" x2="24" y2="10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="22" r="2.5" fill={color} />
    </svg>
  );
}
