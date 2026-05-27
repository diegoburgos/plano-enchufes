import { Group, Rect } from 'react-konva';
import { ElementNode } from './ElementNode';
import type { Block, ElectricalElement } from '../../models/types';

interface BlockNodeProps {
  block: Block;
  elements: ElectricalElement[];
  isSelected: boolean;
  onSelect: (blockId: string) => void;
  onDragEnd?: (blockId: string, dx: number, dy: number) => void;
  onContextMenu?: (blockId: string, x: number, y: number) => void;
  draggable?: boolean;
  toolActive?: boolean;
}

const CELL_SIZE = 18;
const GAP = 2;
// Vertical offset for each switch inside a paired slot, in slot-cell units
const PAIR_OFFSET = CELL_SIZE / 4;

type Slot =
  | { kind: 'single'; element: ElectricalElement }
  | { kind: 'pair'; elements: [ElectricalElement, ElectricalElement] };

function buildSlots(
  block: Block,
  elements: ElectricalElement[],
): Slot[] {
  const byId = new Map(elements.map((el) => [el.id, el]));
  const consumed = new Set<string>();
  const slots: Slot[] = [];

  for (const elementId of block.elementIds) {
    if (consumed.has(elementId)) continue;
    const pair = block.pairs.find((p) => p.elementIds.includes(elementId));
    if (pair) {
      const [a, b] = pair.elementIds;
      const elA = byId.get(a);
      const elB = byId.get(b);
      if (elA && elB) {
        slots.push({ kind: 'pair', elements: [elA, elB] });
        consumed.add(a);
        consumed.add(b);
        continue;
      }
    }
    const el = byId.get(elementId);
    if (el) {
      slots.push({ kind: 'single', element: el });
      consumed.add(elementId);
    }
  }

  return slots;
}

function getGridPositions(count: number): { dx: number; dy: number }[] {
  if (count === 1) {
    return [{ dx: 0, dy: 0 }];
  }
  if (count === 2) {
    return [
      { dx: -(CELL_SIZE + GAP) / 2, dy: 0 },
      { dx: (CELL_SIZE + GAP) / 2, dy: 0 },
    ];
  }
  // 3 or 4 slots: 2x2 grid
  const positions = [
    { dx: -(CELL_SIZE + GAP) / 2, dy: -(CELL_SIZE + GAP) / 2 },
    { dx: (CELL_SIZE + GAP) / 2, dy: -(CELL_SIZE + GAP) / 2 },
    { dx: -(CELL_SIZE + GAP) / 2, dy: (CELL_SIZE + GAP) / 2 },
    { dx: (CELL_SIZE + GAP) / 2, dy: (CELL_SIZE + GAP) / 2 },
  ];
  return positions.slice(0, count);
}

export function BlockNode({
  block,
  elements,
  isSelected,
  onSelect,
  onDragEnd,
  onContextMenu,
  draggable = false,
  toolActive = false,
}: BlockNodeProps) {
  const slots = buildSlots(block, elements);
  const slotCount = slots.length;

  const gridPositions = getGridPositions(slotCount);
  const totalWidth =
    slotCount === 1 ? CELL_SIZE : CELL_SIZE * 2 + GAP;
  const totalHeight =
    slotCount <= 2 ? CELL_SIZE : CELL_SIZE * 2 + GAP;

  return (
    <Group
      id={`block-${block.id}`}
      x={block.x}
      y={block.y}
      draggable={draggable}
      listening={!toolActive}
      onClick={(e) => {
        e.cancelBubble = true;
        onSelect(block.id);
      }}
      onTap={(e) => {
        e.cancelBubble = true;
        onSelect(block.id);
      }}
      onDragEnd={(e) => {
        if (onDragEnd) {
          const dx = e.target.x() - block.x;
          const dy = e.target.y() - block.y;
          e.target.position({ x: block.x, y: block.y });
          onDragEnd(block.id, dx, dy);
        }
      }}
      onContextMenu={(e) => {
        e.evt.preventDefault();
        if (onContextMenu) {
          const stage = e.target.getStage();
          const pointer = stage?.getPointerPosition();
          if (pointer) {
            onContextMenu(block.id, pointer.x, pointer.y);
          }
        }
      }}
    >
      {isSelected && (
        <Rect
          x={-totalWidth / 2 - 6}
          y={-totalHeight / 2 - 6}
          width={totalWidth + 12}
          height={totalHeight + 12}
          stroke="#fff"
          strokeWidth={2}
          dash={[4, 4]}
          cornerRadius={4}
          listening={false}
        />
      )}
      <Rect
        x={-totalWidth / 2 - 2}
        y={-totalHeight / 2 - 2}
        width={totalWidth + 4}
        height={totalHeight + 4}
        fill="rgba(0,0,0,0.3)"
        cornerRadius={4}
      />
      {slots.map((slot, i) => {
        const pos = gridPositions[i];
        if (!pos) return null;
        if (slot.kind === 'single') {
          const el = slot.element;
          return (
            <ElementNode
              key={el.id}
              element={{ ...el, x: pos.dx, y: pos.dy }}
              isSelected={false}
              onSelect={() => {}}
              toolActive={true}
              showCellBackground={false}
            />
          );
        }
        const [a, b] = slot.elements;
        return (
          <Group key={`${a.id}-${b.id}`}>
            <ElementNode
              element={{ ...a, x: pos.dx, y: pos.dy - PAIR_OFFSET }}
              isSelected={false}
              onSelect={() => {}}
              toolActive={true}
              showCellBackground={false}
            />
            <ElementNode
              element={{ ...b, x: pos.dx, y: pos.dy + PAIR_OFFSET }}
              isSelected={false}
              onSelect={() => {}}
              toolActive={true}
              showCellBackground={false}
            />
            <Rect
              x={pos.dx - CELL_SIZE / 2}
              y={pos.dy - CELL_SIZE / 2}
              width={CELL_SIZE}
              height={CELL_SIZE}
              stroke="#FFD54F"
              strokeWidth={1}
              dash={[2, 2]}
              cornerRadius={2}
              listening={false}
            />
          </Group>
        );
      })}
    </Group>
  );
}
