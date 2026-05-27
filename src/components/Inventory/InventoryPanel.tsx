import { ELEMENT_TYPES, ELEMENT_DISPLAY_NAMES } from '../../models/types';
import type { ElectricalElement } from '../../models/types';
import styles from './InventoryPanel.module.css';

interface InventoryPanelProps {
  elements: ElectricalElement[];
}

export function InventoryPanel({ elements }: InventoryPanelProps) {
  const counts = ELEMENT_TYPES.reduce(
    (acc, type) => {
      acc[type] = elements.filter((el) => el.type === type).length;
      return acc;
    },
    {} as Record<string, number>,
  );

  const total = elements.length;

  return (
    <div className={styles.panel}>
      <h2 className={styles.heading}>Inventario</h2>
      <ul className={styles.list}>
        {ELEMENT_TYPES.map((type) => (
          <li key={type} className={styles.row}>
            <span className={styles.name}>
              {ELEMENT_DISPLAY_NAMES[type]}
            </span>
            <span className={styles.count}>{counts[type]}</span>
          </li>
        ))}
      </ul>
      <div className={styles.total}>
        <span>Total</span>
        <span>{total}</span>
      </div>
    </div>
  );
}
