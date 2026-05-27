import type { ElectricalElement, Block, ElementType } from '../models/types';
import { ELEMENT_GROUPING, getBlockSlotCount } from '../models/types';

const PROXIMITY_THRESHOLD = 40;

function euclideanDistance(x1: number, y1: number, x2: number, y2: number): number {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

function areTypesCompatible(a: ElementType, b: ElementType): boolean {
  const ga = ELEMENT_GROUPING[a];
  const gb = ELEMENT_GROUPING[b];
  if (ga === null || gb === null) return false;
  return ga === gb;
}

export function findNearbyTarget(
  elements: ElectricalElement[],
  blocks: Block[],
  x: number,
  y: number,
  newElementType: ElementType,
  excludeId?: string,
): { type: 'element'; element: ElectricalElement } | { type: 'block'; block: Block } | null {
  let closestDistance = PROXIMITY_THRESHOLD;
  let result: { type: 'element'; element: ElectricalElement } | { type: 'block'; block: Block } | null = null;

  // Check standalone elements (blockId === null), same grouping category only
  for (const element of elements) {
    if (element.blockId !== null) continue;
    if (element.id === excludeId) continue;
    if (!areTypesCompatible(newElementType, element.type)) continue;

    const distance = euclideanDistance(x, y, element.x, element.y);
    if (distance <= closestDistance) {
      closestDistance = distance;
      result = { type: 'element', element };
    }
  }

  // Check blocks — compatible if all members share the same category
  for (const block of blocks) {
    if (block.id === excludeId) continue;

    const firstMember = elements.find(
      (el) => el.blockId === block.id,
    );
    if (firstMember && !areTypesCompatible(newElementType, firstMember.type)) {
      continue;
    }

    const distance = euclideanDistance(x, y, block.x, block.y);
    if (distance <= closestDistance) {
      closestDistance = distance;
      result = { type: 'block', block };
    }
  }

  return result;
}

export function canAddToBlock(block: Block): boolean {
  return getBlockSlotCount(block) < 4;
}

export function computeBlockCenter(
  elements: ElectricalElement[],
  elementIds: string[],
): { x: number; y: number } {
  const blockElements = elements.filter((el) => elementIds.includes(el.id));

  if (blockElements.length === 0) {
    return { x: 0, y: 0 };
  }

  const sumX = blockElements.reduce((acc, el) => acc + el.x, 0);
  const sumY = blockElements.reduce((acc, el) => acc + el.y, 0);

  return {
    x: sumX / blockElements.length,
    y: sumY / blockElements.length,
  };
}
