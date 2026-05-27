interface IconProps {
  size?: number;
  color?: string;
}

export function InterruptorConmutadoIcon({ size = 32, color = '#FFB74D' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Interruptor conmutado"
      role="img"
    >
      <circle cx="16" cy="16" r="14" fill="none" stroke={color} strokeWidth="2" />
      <line x1="16" y1="22" x2="8" y2="10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="16" y1="22" x2="24" y2="10" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="22" r="2.5" fill={color} />
    </svg>
  );
}
