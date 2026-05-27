import type { Project, ElectricalElement, ElementType } from '../models/types';
import { getBlockSlotCount } from '../models/types';

interface ShoppingItem {
  ref: string;
  description: string;
  quantity: number;
  category: string;
}

// Simon 82 Detail Blanco — references for white finish
// Suffix -030 = Blanco

// Marcos (frames) — depend on number of slots in a point (a slot may host
// either one full-width element or one narrow pair of switches)
const MARCOS = {
  1: { ref: '8200610-030', desc: 'Marco 1 elemento blanco' },
  2: { ref: '8200620-030', desc: 'Marco 2 elementos blanco' },
  3: { ref: '8200630-030', desc: 'Marco 3 elementos blanco' },
  4: { ref: '8200640-030', desc: 'Marco 4 elementos blanco' },
};

// Mecanismos (mechanisms) — the functional part behind the wall.
// Element types absent from this map are excluded from the shopping list
// (e.g. termostato, which is sourced separately and not part of the
// Simon 82 frame system).
const MECANISMOS: Partial<Record<ElementType, { ref: string; desc: string }>> = {
  enchufe: { ref: '75432-39', desc: 'Base de enchufe schuko, embornamiento a tornillo' },
  interruptor: { ref: '7700101-039', desc: 'Interruptor unipolar' },
  interruptor_conmutado: { ref: '7700201-039', desc: 'Conmutador' },
  interruptor_persianas: { ref: '75333-39', desc: 'Interruptor para gestión de persianas con tres posiciones' },
  regulador: { ref: '75319-39', desc: 'Regulador giratorio universal 500 W' },
  toma_ethernet: { ref: '75540-39', desc: 'Conector RJ45 categoría 5e UTP' },
  toma_television: { ref: '75486-39', desc: 'Toma R-TV única' },
};

// Mecanismos estrechos — half-width versions used when two switches share
// a single frame slot (only available for standard switch + conmutador)
const MECANISMOS_ESTRECHOS: Partial<Record<ElementType, { ref: string; desc: string }>> = {
  interruptor: { ref: '75101-39', desc: 'Interruptor unipolar estrecho 10 AX' },
  interruptor_conmutado: { ref: '75102-39', desc: 'Conmutador estrecho 10 AX' },
};

// Tapas/Teclas (covers/keys) — the visible decorative part.
// See MECANISMOS comment regarding excluded types.
const TAPAS: Partial<Record<ElementType, { ref: string; desc: string }>> = {
  enchufe: { ref: '82041-30', desc: 'Tapa enchufe schuko blanco (con dispositivo de seguridad)' },
  interruptor: { ref: '82010-30', desc: 'Tecla interruptor/conmutador blanco' },
  interruptor_conmutado: { ref: '82010-30', desc: 'Tecla interruptor/conmutador blanco' },
  interruptor_persianas: { ref: '82033-30', desc: 'Tecla persianas blanco' },
  regulador: { ref: '82054-30', desc: 'Tapa regulador con mando giratorio blanco' },
  toma_ethernet: { ref: '82005', desc: 'Adaptador para conectores informáticos AMP/SYSTIMAX' },
  toma_television: { ref: '82053-30', desc: 'Tapa toma TV/SAT blanco' },
};

const TAPAS_ESTRECHAS: Partial<Record<ElementType, { ref: string; desc: string }>> = {
  interruptor: { ref: '82016-30', desc: 'Tecla estrecha interruptor/conmutador blanco' },
  interruptor_conmutado: { ref: '82016-30', desc: 'Tecla estrecha interruptor/conmutador blanco' },
};

export interface ShoppingList {
  items: ShoppingItem[];
  summary: {
    totalElements: number;
    totalStandalonePoints: number;
    totalBlocks: number;
    totalFrames: number;
    totalMechanisms: number;
    totalCovers: number;
  };
}

export function generateShoppingList(project: Project): ShoppingList {
  const items = new Map<string, ShoppingItem>();

  function addItem(ref: string, description: string, quantity: number, category: string) {
    const existing = items.get(ref);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.set(ref, { ref, description, quantity, category });
    }
  }

  // Identify installation points: standalone elements + blocks
  const standaloneElements = project.elements.filter((el) => !el.blockId);
  const blocks = project.blocks;

  // Each standalone element needs: 1 marco (1 elem), 1 tapa, 1 mecanismo
  for (const el of standaloneElements) {
    const mecanismo = MECANISMOS[el.type];
    const tapa = TAPAS[el.type];
    if (!mecanismo || !tapa) continue;

    const marco = MARCOS[1];
    addItem(marco.ref, marco.desc, 1, 'Marcos');
    addItem(mecanismo.ref, mecanismo.desc, 1, 'Mecanismos');
    addItem(tapa.ref, tapa.desc, 1, 'Tapas y teclas');
  }

  // Each block needs: 1 marco sized by slot count (paired switches share a slot),
  // narrow mech/key for paired switches, normal mech/key for the rest
  for (const block of blocks) {
    const memberElements = block.elementIds
      .map((id) => project.elements.find((el) => el.id === id))
      .filter((el): el is ElectricalElement => !!el);

    const slots = Math.max(1, Math.min(4, getBlockSlotCount(block))) as 1 | 2 | 3 | 4;
    const marco = MARCOS[slots];
    addItem(marco.ref, marco.desc, 1, 'Marcos');

    const pairedIds = new Set(block.pairs.flatMap((p) => p.elementIds));

    for (const el of memberElements) {
      const isPaired = pairedIds.has(el.id);
      const mecanismo =
        (isPaired && MECANISMOS_ESTRECHOS[el.type]) || MECANISMOS[el.type];
      const tapa = (isPaired && TAPAS_ESTRECHAS[el.type]) || TAPAS[el.type];
      if (!mecanismo || !tapa) continue;
      addItem(mecanismo.ref, mecanismo.desc, 1, 'Mecanismos');
      addItem(tapa.ref, tapa.desc, 1, 'Tapas y teclas');
    }
  }

  const sortedItems = Array.from(items.values()).sort((a, b) => {
    const catOrder = ['Marcos', 'Mecanismos', 'Tapas y teclas'];
    const catDiff = catOrder.indexOf(a.category) - catOrder.indexOf(b.category);
    if (catDiff !== 0) return catDiff;
    return a.ref.localeCompare(b.ref);
  });

  return {
    items: sortedItems,
    summary: {
      totalElements: project.elements.length,
      totalStandalonePoints: standaloneElements.length,
      totalBlocks: blocks.length,
      totalFrames: sortedItems
        .filter((i) => i.category === 'Marcos')
        .reduce((sum, i) => sum + i.quantity, 0),
      totalMechanisms: sortedItems
        .filter((i) => i.category === 'Mecanismos')
        .reduce((sum, i) => sum + i.quantity, 0),
      totalCovers: sortedItems
        .filter((i) => i.category === 'Tapas y teclas')
        .reduce((sum, i) => sum + i.quantity, 0),
    },
  };
}

export function shoppingListToText(list: ShoppingList): string {
  const lines: string[] = [];
  lines.push('LISTA DE COMPRA — Simon 82 Detail Blanco');
  lines.push('='.repeat(50));
  lines.push('');

  let currentCategory = '';
  for (const item of list.items) {
    if (item.category !== currentCategory) {
      currentCategory = item.category;
      lines.push(`── ${currentCategory.toUpperCase()} ──`);
    }
    lines.push(`  ${item.quantity}x  ${item.ref}  ${item.description}`);
  }

  lines.push('');
  lines.push('── RESUMEN ──');
  lines.push(`  Elementos totales: ${list.summary.totalElements}`);
  lines.push(`  Puntos individuales: ${list.summary.totalStandalonePoints}`);
  lines.push(`  Bloques: ${list.summary.totalBlocks}`);
  lines.push(`  Total marcos: ${list.summary.totalFrames}`);
  lines.push(`  Total mecanismos: ${list.summary.totalMechanisms}`);
  lines.push(`  Total tapas/teclas: ${list.summary.totalCovers}`);

  return lines.join('\n');
}
