import type { ElementType } from '../../models/types';
import { EnchufeIcon } from '../../icons/EnchufeIcon';
import { InterruptorIcon } from '../../icons/InterruptorIcon';
import { InterruptorConmutadoIcon } from '../../icons/InterruptorConmutadoIcon';
import { InterruptorPersianasIcon } from '../../icons/InterruptorPersianasIcon';
import { ReguladorIcon } from '../../icons/ReguladorIcon';
import { TomaEthernetIcon } from '../../icons/TomaEthernetIcon';
import { TomaTelevisionIcon } from '../../icons/TomaTelevisionIcon';
import { TermostatoIcon } from '../../icons/TermostatoIcon';
import { PuntoLuzTechoIcon } from '../../icons/PuntoLuzTechoIcon';
import { AppliqueParedIcon } from '../../icons/AppliqueParedIcon';
import { TiraLedIcon } from '../../icons/TiraLedIcon';
import styles from './Toolbar.module.css';

const ICON_MAP: Record<ElementType, React.FC<{ size?: number }>> = {
  enchufe: EnchufeIcon,
  interruptor: InterruptorIcon,
  interruptor_conmutado: InterruptorConmutadoIcon,
  interruptor_persianas: InterruptorPersianasIcon,
  regulador: ReguladorIcon,
  toma_ethernet: TomaEthernetIcon,
  toma_television: TomaTelevisionIcon,
  termostato: TermostatoIcon,
  punto_luz_techo: PuntoLuzTechoIcon,
  aplique_pared: AppliqueParedIcon,
  tira_led: TiraLedIcon,
};

interface ToolButtonProps {
  type: ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export function ToolButton({ type, label, isActive, onClick }: ToolButtonProps) {
  const Icon = ICON_MAP[type];

  return (
    <button
      className={`${styles.toolButton} ${isActive ? styles.active : ''}`}
      onClick={onClick}
      aria-label={label}
      aria-pressed={isActive}
      title={label}
    >
      <Icon size={24} />
      <span className={styles.label}>{label}</span>
    </button>
  );
}
