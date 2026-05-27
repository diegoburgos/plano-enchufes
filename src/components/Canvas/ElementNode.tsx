import { Group, Circle, Line, Rect } from 'react-konva';
import {
  TIRA_LED_DEFAULT_ANGLE,
  TIRA_LED_DEFAULT_LENGTH,
  type ElectricalElement,
  type ElementType,
} from '../../models/types';

interface ElementGeometry {
  x: number;
  y: number;
  length: number;
  angle: number;
}

interface ElementNodeProps {
  element: ElectricalElement;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDragEnd?: (id: string, x: number, y: number) => void;
  onResize?: (
    id: string,
    next: ElementGeometry,
    prev: ElementGeometry,
  ) => void;
  draggable?: boolean;
  toolActive?: boolean;
  showCellBackground?: boolean;
  // Whether to expose `id` on the Konva node so the export service can find it.
  // BlockNode-internal ElementNodes leave this off to avoid duplicate ids.
  standalone?: boolean;
}

const ICON_SCALE = 0.5;
// Match the per-cell size used inside BlockNode (CELL_SIZE = 18 + 4px padding = 22 canvas px).
const CELL_LOCAL = 22 / ICON_SCALE;
const CELL_HALF = CELL_LOCAL / 2;

function renderIcon(type: ElementType, color: string) {
  switch (type) {
    case 'enchufe':
      return (
        <>
          <Circle radius={14} stroke={color} strokeWidth={2} />
          <Line points={[-4, -6, -4, 6]} stroke={color} strokeWidth={2.5} lineCap="round" />
          <Line points={[4, -6, 4, 6]} stroke={color} strokeWidth={2.5} lineCap="round" />
        </>
      );
    case 'interruptor':
      return (
        <>
          <Circle radius={14} stroke={color} strokeWidth={2} />
          <Line points={[0, 6, 8, -6]} stroke={color} strokeWidth={2.5} lineCap="round" />
          <Circle x={0} y={6} radius={2.5} fill={color} />
        </>
      );
    case 'interruptor_conmutado':
      return (
        <>
          <Circle radius={14} stroke={color} strokeWidth={2} />
          <Line points={[0, 6, -8, -6]} stroke={color} strokeWidth={2.5} lineCap="round" />
          <Line points={[0, 6, 8, -6]} stroke={color} strokeWidth={2.5} lineCap="round" />
          <Circle x={0} y={6} radius={2.5} fill={color} />
        </>
      );
    case 'interruptor_persianas':
      return (
        <>
          <Circle radius={14} stroke={color} strokeWidth={2} />
          <Line points={[-4, -2, 0, -8, 4, -2]} stroke={color} strokeWidth={2.5} lineCap="round" lineJoin="round" />
          <Line points={[-4, 4, 0, 10, 4, 4]} stroke={color} strokeWidth={2.5} lineCap="round" lineJoin="round" />
        </>
      );
    case 'regulador':
      return (
        <>
          <Circle radius={14} stroke={color} strokeWidth={2} />
          <Circle radius={5} stroke={color} strokeWidth={1.5} />
          <Line points={[0, 0, 0, -10]} stroke={color} strokeWidth={2} lineCap="round" />
        </>
      );
    case 'toma_ethernet':
      return (
        <>
          <Rect x={-12} y={-8} width={24} height={16} cornerRadius={3} stroke={color} strokeWidth={2} />
          <Line points={[-6, -4, -6, 4]} stroke={color} strokeWidth={1.5} />
          <Line points={[-2, -4, -2, 4]} stroke={color} strokeWidth={1.5} />
          <Line points={[2, -4, 2, 4]} stroke={color} strokeWidth={1.5} />
          <Line points={[6, -4, 6, 4]} stroke={color} strokeWidth={1.5} />
        </>
      );
    case 'toma_television':
      return (
        <>
          <Circle radius={14} stroke={color} strokeWidth={2} />
          <Circle radius={4} stroke={color} strokeWidth={2} />
          <Line points={[0, -12, 0, -4]} stroke={color} strokeWidth={2} lineCap="round" />
        </>
      );
    case 'termostato':
      return (
        <>
          <Circle radius={14} stroke={color} strokeWidth={2} />
          <Line points={[0, -7, 0, 2]} stroke={color} strokeWidth={2.5} lineCap="round" />
          <Circle x={0} y={5} radius={3} fill={color} />
        </>
      );
    case 'punto_luz_techo':
      return (
        <>
          <Circle radius={14} stroke={color} strokeWidth={2} />
          <Line points={[-10, -10, 10, 10]} stroke={color} strokeWidth={2.5} lineCap="round" />
          <Line points={[10, -10, -10, 10]} stroke={color} strokeWidth={2.5} lineCap="round" />
        </>
      );
    case 'aplique_pared':
      return (
        <>
          <Line points={[-14, 8, 14, 8]} stroke={color} strokeWidth={2.5} lineCap="round" />
          <Circle radius={10} stroke={color} strokeWidth={2} y={8} />
          <Line points={[-7, 2, 7, 2]} stroke={color} strokeWidth={2} lineCap="round" />
          <Line points={[-5, -2, 5, -2]} stroke={color} strokeWidth={2} lineCap="round" />
        </>
      );
    case 'tira_led':
      // Handled by LedStripNode (rendered at full canvas scale, not via this scaled icon group).
      return null;
  }
}

const COLOR_MAP: Record<ElementType, string> = {
  enchufe: '#4FC3F7',
  interruptor: '#81C784',
  interruptor_conmutado: '#FFB74D',
  interruptor_persianas: '#CE93D8',
  regulador: '#FFD54F',
  toma_ethernet: '#26A69A',
  toma_television: '#F06292',
  termostato: '#FF8A65',
  punto_luz_techo: '#FFEE58',
  aplique_pared: '#FFCA28',
  tira_led: '#FFA726',
};

function LedStripNode({
  element,
  isSelected,
  onSelect,
  onDragEnd,
  onResize,
  draggable = false,
  toolActive = false,
  standalone = false,
}: ElementNodeProps) {
  const color = COLOR_MAP.tira_led;
  const length = element.length ?? TIRA_LED_DEFAULT_LENGTH;
  const angle = element.angle ?? TIRA_LED_DEFAULT_ANGLE;
  const degrees = (angle * 180) / Math.PI;

  const halfL = length / 2;
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  // Endpoints in coords local to the outer (unrotated) Group at (element.x, element.y).
  const aLocal = { x: -halfL * cosA, y: -halfL * sinA };
  const bLocal = { x: halfL * cosA, y: halfL * sinA };

  // Distribute LED dots: one every ~8 canvas px, at least 3, capped at 20.
  const dotCount = Math.max(3, Math.min(20, Math.round(length / 8)));

  function handleEndpointDragEnd(
    movedEndpoint: 'a' | 'b',
    newLocalX: number,
    newLocalY: number,
    konvaTarget: { position: (p: { x: number; y: number }) => void },
  ) {
    const fixedLocal = movedEndpoint === 'a' ? bLocal : aLocal;
    const dx = newLocalX - fixedLocal.x;
    const dy = newLocalY - fixedLocal.y;
    const newLength = Math.hypot(dx, dy);
    // If the user collapsed the strip onto a single point, fall back to a small length.
    const safeLength = Math.max(8, newLength);
    const newAngle =
      movedEndpoint === 'a'
        ? Math.atan2(fixedLocal.y - newLocalY, fixedLocal.x - newLocalX)
        : Math.atan2(newLocalY - fixedLocal.y, newLocalX - fixedLocal.x);
    const centerLocal = {
      x: (newLocalX + fixedLocal.x) / 2,
      y: (newLocalY + fixedLocal.y) / 2,
    };
    const newX = element.x + centerLocal.x;
    const newY = element.y + centerLocal.y;

    // Reset the Konva handle to its rendered position; React will redraw at the new
    // endpoint coordinates once the state update lands.
    konvaTarget.position(movedEndpoint === 'a' ? aLocal : bLocal);

    if (onResize) {
      onResize(
        element.id,
        { x: newX, y: newY, length: safeLength, angle: newAngle },
        { x: element.x, y: element.y, length, angle },
      );
    }
  }

  return (
    <Group
      id={standalone ? element.id : undefined}
      x={element.x}
      y={element.y}
      draggable={draggable}
      listening={!toolActive}
      onClick={(e) => {
        e.cancelBubble = true;
        onSelect(element.id);
      }}
      onTap={(e) => {
        e.cancelBubble = true;
        onSelect(element.id);
      }}
      onDragEnd={(e) => {
        if (onDragEnd) {
          onDragEnd(element.id, e.target.x(), e.target.y());
        }
      }}
    >
      <Group rotation={degrees}>
        {isSelected && (
          <Rect
            x={-halfL - 6}
            y={-9}
            width={length + 12}
            height={18}
            stroke="#fff"
            strokeWidth={1.5}
            dash={[6, 6]}
            cornerRadius={4}
            listening={false}
          />
        )}
        <Rect
          x={-halfL}
          y={-4}
          width={length}
          height={8}
          stroke={color}
          strokeWidth={1.5}
          cornerRadius={2}
          fill="rgba(0,0,0,0.3)"
        />
        {Array.from({ length: dotCount }).map((_, i) => {
          const t = dotCount === 1 ? 0.5 : i / (dotCount - 1);
          const px = -halfL + t * length;
          return <Circle key={i} x={px} y={0} radius={1.2} fill={color} />;
        })}
      </Group>
      {isSelected && (
        <>
          <Circle
            x={aLocal.x}
            y={aLocal.y}
            radius={5}
            fill="#fff"
            stroke={color}
            strokeWidth={2}
            draggable
            onMouseDown={(e) => {
              e.cancelBubble = true;
            }}
            onTouchStart={(e) => {
              e.cancelBubble = true;
            }}
            onDragEnd={(e) => {
              e.cancelBubble = true;
              handleEndpointDragEnd('a', e.target.x(), e.target.y(), e.target);
            }}
          />
          <Circle
            x={bLocal.x}
            y={bLocal.y}
            radius={5}
            fill="#fff"
            stroke={color}
            strokeWidth={2}
            draggable
            onMouseDown={(e) => {
              e.cancelBubble = true;
            }}
            onTouchStart={(e) => {
              e.cancelBubble = true;
            }}
            onDragEnd={(e) => {
              e.cancelBubble = true;
              handleEndpointDragEnd('b', e.target.x(), e.target.y(), e.target);
            }}
          />
        </>
      )}
    </Group>
  );
}

export function ElementNode(props: ElementNodeProps) {
  if (props.element.type === 'tira_led') {
    return <LedStripNode {...props} />;
  }

  const {
    element,
    isSelected,
    onSelect,
    onDragEnd,
    draggable = false,
    toolActive = false,
    showCellBackground = true,
    standalone = false,
  } = props;
  const color = COLOR_MAP[element.type];

  return (
    <Group
      id={standalone ? element.id : undefined}
      x={element.x}
      y={element.y}
      scaleX={ICON_SCALE}
      scaleY={ICON_SCALE}
      draggable={draggable}
      listening={!toolActive}
      onClick={(e) => {
        e.cancelBubble = true;
        onSelect(element.id);
      }}
      onTap={(e) => {
        e.cancelBubble = true;
        onSelect(element.id);
      }}
      onDragEnd={(e) => {
        if (onDragEnd) {
          onDragEnd(element.id, e.target.x(), e.target.y());
        }
      }}
    >
      {isSelected && (
        <Rect
          x={-CELL_HALF - 12}
          y={-CELL_HALF - 12}
          width={CELL_LOCAL + 24}
          height={CELL_LOCAL + 24}
          stroke="#fff"
          strokeWidth={2 / ICON_SCALE}
          dash={[8, 8]}
          cornerRadius={8}
          listening={false}
        />
      )}
      {showCellBackground && (
        <Rect
          x={-CELL_HALF}
          y={-CELL_HALF}
          width={CELL_LOCAL}
          height={CELL_LOCAL}
          fill="rgba(0,0,0,0.3)"
          cornerRadius={8}
          listening={false}
        />
      )}
      {renderIcon(element.type, color)}
    </Group>
  );
}
