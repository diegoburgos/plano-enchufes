import { useState } from 'react';
import { ELEMENT_DISPLAY_NAMES, PAIRABLE_TYPES } from '../../models/types';
import type { Block, ElectricalElement, Pair } from '../../models/types';
import styles from './ContextMenu.module.css';

interface ContextMenuProps {
  x: number;
  y: number;
  block: Block;
  elements: ElectricalElement[];
  onSelectElement: (id: string) => void;
  onCreatePair: (blockId: string, elementIds: [string, string]) => void;
  onRemovePair: (blockId: string, pairId: string) => void;
  onClose: () => void;
}

export function ContextMenu({
  x,
  y,
  block,
  elements,
  onSelectElement,
  onCreatePair,
  onRemovePair,
  onClose,
}: ContextMenuProps) {
  const [picked, setPicked] = useState<string[]>([]);

  const elementById = new Map(elements.map((el) => [el.id, el]));
  const pairById = new Map<string, Pair>();
  for (const p of block.pairs) {
    pairById.set(p.elementIds[0], p);
    pairById.set(p.elementIds[1], p);
  }

  const unpairedPairable = elements.filter(
    (el) => PAIRABLE_TYPES.has(el.type) && !pairById.has(el.id),
  );

  function togglePick(id: string) {
    setPicked((prev) =>
      prev.includes(id)
        ? prev.filter((p) => p !== id)
        : prev.length < 2
          ? [...prev, id]
          : [prev[1], id],
    );
  }

  function commitPair() {
    if (picked.length !== 2) return;
    onCreatePair(block.id, [picked[0], picked[1]]);
    setPicked([]);
    onClose();
  }

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.menu} style={{ left: x, top: y }}>
        <div className={styles.sectionLabel}>Elementos</div>
        {block.elementIds.map((id) => {
          const el = elementById.get(id);
          if (!el) return null;
          const pair = pairById.get(el.id);
          return (
            <div key={el.id} className={styles.row}>
              <button
                className={styles.item}
                onClick={() => {
                  onSelectElement(el.id);
                  onClose();
                }}
              >
                {ELEMENT_DISPLAY_NAMES[el.type]}
                {pair && <span className={styles.pairBadge}>par</span>}
              </button>
              {pair && (
                <button
                  className={styles.iconBtn}
                  title="Deshacer par"
                  onClick={() => {
                    onRemovePair(block.id, pair.id);
                    onClose();
                  }}
                >
                  ×
                </button>
              )}
            </div>
          );
        })}

        {unpairedPairable.length >= 2 && (
          <>
            <div className={styles.sectionLabel}>Crear par estrecho</div>
            {unpairedPairable.map((el) => (
              <label key={el.id} className={styles.checkRow}>
                <input
                  type="checkbox"
                  checked={picked.includes(el.id)}
                  onChange={() => togglePick(el.id)}
                />
                <span>{ELEMENT_DISPLAY_NAMES[el.type]}</span>
              </label>
            ))}
            <button
              className={styles.primaryBtn}
              disabled={picked.length !== 2}
              onClick={commitPair}
            >
              Emparejar {picked.length === 2 ? '' : `(${picked.length}/2)`}
            </button>
          </>
        )}
      </div>
    </>
  );
}
