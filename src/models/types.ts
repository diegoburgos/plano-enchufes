export const ELEMENT_TYPES = [
  'enchufe',
  'interruptor',
  'interruptor_conmutado',
  'interruptor_persianas',
  'regulador',
  'toma_ethernet',
  'toma_television',
  'termostato',
  'punto_luz_techo',
  'aplique_pared',
  'tira_led',
] as const;

export type ElementType = (typeof ELEMENT_TYPES)[number];

export const ELEMENT_DISPLAY_NAMES: Record<ElementType, string> = {
  enchufe: 'Enchufe',
  interruptor: 'Interruptor',
  interruptor_conmutado: 'Interruptor conmutado',
  interruptor_persianas: 'Interruptor para persianas',
  regulador: 'Regulador de luz',
  toma_ethernet: 'Toma de ethernet',
  toma_television: 'Toma de televisión',
  termostato: 'Termostato',
  punto_luz_techo: 'Punto de luz (techo)',
  aplique_pared: 'Aplique de pared',
  tira_led: 'Tira LED',
};

export type GroupingCategory = 'tomas' | 'interruptores';

// `null` means the element cannot share a block with any other element.
export const ELEMENT_GROUPING: Record<ElementType, GroupingCategory | null> = {
  enchufe: 'tomas',
  toma_ethernet: 'tomas',
  toma_television: 'tomas',
  interruptor: 'interruptores',
  interruptor_conmutado: 'interruptores',
  interruptor_persianas: 'interruptores',
  regulador: 'interruptores',
  termostato: null,
  punto_luz_techo: null,
  aplique_pared: null,
  tira_led: null,
};

// Switch types that can be installed as a "narrow" pair (two in one frame slot).
export const PAIRABLE_TYPES: ReadonlySet<ElementType> = new Set([
  'interruptor',
  'interruptor_conmutado',
  'interruptor_persianas',
]);

export function canPair(a: ElementType, b: ElementType): boolean {
  return PAIRABLE_TYPES.has(a) && PAIRABLE_TYPES.has(b);
}

export interface ElectricalElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  blockId: string | null;
  // Used only by `tira_led`: visual length in canvas-native units (matches the
  // coordinate system inside ElementNode, where radius=14 ≈ the standard icon size)
  // and angle in radians measured from the positive x-axis.
  length?: number;
  angle?: number;
}

// Default geometry for a freshly placed LED strip.
export const TIRA_LED_DEFAULT_LENGTH = 60;
export const TIRA_LED_DEFAULT_ANGLE = 0;

export interface Pair {
  id: string;
  elementIds: [string, string];
}

export interface Block {
  id: string;
  elementIds: string[];
  pairs: Pair[];
  x: number;
  y: number;
}

export function getBlockSlotCount(block: Block): number {
  return block.elementIds.length - block.pairs.length;
}

export function getElementPairId(
  block: Block,
  elementId: string,
): string | null {
  const pair = block.pairs.find((p) => p.elementIds.includes(elementId));
  return pair ? pair.id : null;
}

export interface FloorPlan {
  width: number;
  height: number;
  fileSize: number;
  dataUrl: string;
}

export interface Project {
  floorPlan: FloorPlan | null;
  elements: ElectricalElement[];
  blocks: Block[];
  lastModified: string;
}

export type ActionType =
  | 'PLACE_ELEMENT'
  | 'MOVE_ELEMENT'
  | 'DELETE_ELEMENT'
  | 'CREATE_BLOCK'
  | 'ADD_TO_BLOCK'
  | 'DETACH_FROM_BLOCK'
  | 'DISSOLVE_BLOCK'
  | 'MOVE_BLOCK'
  | 'PAIR_ELEMENTS'
  | 'UNPAIR_ELEMENTS'
  | 'RESIZE_ELEMENT';

export interface UndoableAction {
  type: ActionType;
  forward: unknown;
  inverse: unknown;
}

export type SelectedTool = ElementType | null;

export interface Selection {
  type: 'element' | 'block';
  id: string;
}
