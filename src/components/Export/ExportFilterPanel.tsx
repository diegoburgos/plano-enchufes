import {
  ELEMENT_TYPES,
  ELEMENT_DISPLAY_NAMES,
  type ElementType,
} from '../../models/types';
import styles from './ExportFilterPanel.module.css';

interface ExportFilterPanelProps {
  selectedTypes: ReadonlySet<ElementType>;
  onChange: (next: ReadonlySet<ElementType>) => void;
}

export function ExportFilterPanel({
  selectedTypes,
  onChange,
}: ExportFilterPanelProps) {
  function toggle(type: ElementType) {
    const next = new Set(selectedTypes);
    if (next.has(type)) {
      next.delete(type);
    } else {
      next.add(type);
    }
    onChange(next);
  }

  function selectAll() {
    onChange(new Set(ELEMENT_TYPES));
  }

  function selectNone() {
    onChange(new Set());
  }

  return (
    <div className={styles.panel}>
      <h2 className={styles.heading}>Filtro de exportación</h2>
      <div className={styles.quickActions}>
        <button className={styles.quickButton} onClick={selectAll}>
          Todos
        </button>
        <button className={styles.quickButton} onClick={selectNone}>
          Ninguno
        </button>
      </div>
      <div className={styles.list}>
        {ELEMENT_TYPES.map((type) => {
          const checked = selectedTypes.has(type);
          return (
            <label key={type} className={styles.row}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={checked}
                onChange={() => toggle(type)}
              />
              <span className={styles.label}>
                {ELEMENT_DISPLAY_NAMES[type]}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
