interface IconProps {
  size?: number;
  color?: string;
}

export function PuntoLuzTechoIcon({ size = 32, color = '#FFEE58' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-label="Punto de luz en techo"
      role="img"
    >
      <circle cx="16" cy="16" r="14" fill="none" stroke={color} strokeWidth="2" />
      <line x1="6" y1="6" x2="26" y2="26" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="26" y1="6" x2="6" y2="26" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
