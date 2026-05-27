import { useState } from 'react';
import type { Project } from '../../models/types';
import {
  generateShoppingList,
  shoppingListToText,
  type ShoppingList,
} from '../../services/shoppingListService';
import styles from './ShoppingListPanel.module.css';

interface ShoppingListPanelProps {
  project: Project;
  onClose: () => void;
}

export function ShoppingListPanel({ project, onClose }: ShoppingListPanelProps) {
  const [list] = useState<ShoppingList>(() => generateShoppingList(project));

  function handleCopy() {
    const text = shoppingListToText(list);
    navigator.clipboard.writeText(text);
  }

  function handleDownload() {
    const text = shoppingListToText(list);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lista-compra-simon82.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  let currentCategory = '';

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <h2 className={styles.title}>Lista de compra — Simon 82 Detail Blanco</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar">
            &times;
          </button>
        </div>

        <div className={styles.summary}>
          <span>{list.summary.totalElements} elementos</span>
          <span>{list.summary.totalFrames} marcos</span>
          <span>{list.summary.totalMechanisms} mecanismos</span>
          <span>{list.summary.totalCovers} tapas</span>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Cant.</th>
                <th>Referencia</th>
                <th>Descripción</th>
              </tr>
            </thead>
            <tbody>
              {list.items.map((item) => {
                const showCategory = item.category !== currentCategory;
                currentCategory = item.category;
                return (
                  <>
                    {showCategory && (
                      <tr key={`cat-${item.category}`} className={styles.categoryRow}>
                        <td colSpan={3}>{item.category}</td>
                      </tr>
                    )}
                    <tr key={item.ref}>
                      <td className={styles.qty}>{item.quantity}</td>
                      <td className={styles.ref}>{item.ref}</td>
                      <td>{item.description}</td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className={styles.actions}>
          <button onClick={handleCopy}>Copiar al portapapeles</button>
          <button onClick={handleDownload}>Descargar .txt</button>
        </div>
      </div>
    </div>
  );
}
