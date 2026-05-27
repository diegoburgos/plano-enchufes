interface IconProps {
  size?: number;
  color?: string;
}

export function InterruptorPersianasIcon({ size = 32, color = '#CE93D8' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Interruptor para persianas"
      role="img"
    >
      <circle cx="16" cy="16" r="14" fill="none" stroke={color} strokeWidth="2" />
      <polyline points="12,14 16,8 20,14" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="12,20 16,26 20,20" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
