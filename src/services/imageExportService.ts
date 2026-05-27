import type React from 'react';
import type { ElementType, Project } from '../models/types';
import { ELEMENT_TYPES, ELEMENT_DISPLAY_NAMES } from '../models/types';

const ELEMENT_COLORS: Record<ElementType, string> = {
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

// Mirrors the shapes drawn by ElementNode.tsx (Konva). Caller is expected to
// translate/scale the context first; coordinates are in the same native units
// as ElementNode (icons span roughly ±14 around the origin).
function drawIconShape(
  ctx: CanvasRenderingContext2D,
  type: ElementType,
  color: string,
): void {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineJoin = 'round';

  switch (type) {
    case 'enchufe':
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-4, -6);
      ctx.lineTo(-4, 6);
      ctx.moveTo(4, -6);
      ctx.lineTo(4, 6);
      ctx.stroke();
      break;
    case 'interruptor':
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.lineTo(8, -6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 6, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'interruptor_conmutado':
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.lineTo(-8, -6);
      ctx.moveTo(0, 6);
      ctx.lineTo(8, -6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 6, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'interruptor_persianas':
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-4, -2);
      ctx.lineTo(0, -8);
      ctx.lineTo(4, -2);
      ctx.moveTo(-4, 4);
      ctx.lineTo(0, 10);
      ctx.lineTo(4, 4);
      ctx.stroke();
      break;
    case 'regulador':
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -10);
      ctx.stroke();
      break;
    case 'toma_ethernet':
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-12, -8, 24, 16, 3);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (const x of [-6, -2, 2, 6]) {
        ctx.moveTo(x, -4);
        ctx.lineTo(x, 4);
      }
      ctx.stroke();
      break;
    case 'toma_television':
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(0, -4);
      ctx.stroke();
      break;
    case 'termostato':
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(0, 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 5, 3, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'punto_luz_techo':
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, -10);
      ctx.lineTo(10, 10);
      ctx.moveTo(10, -10);
      ctx.lineTo(-10, 10);
      ctx.stroke();
      break;
    case 'aplique_pared':
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-14, 8);
      ctx.lineTo(14, 8);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 8, 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-7, 2);
      ctx.lineTo(7, 2);
      ctx.moveTo(-5, -2);
      ctx.lineTo(5, -2);
      ctx.stroke();
      break;
    case 'tira_led':
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-14, -4, 28, 8, 2);
      ctx.stroke();
      for (const x of [-9, -3, 3, 9]) {
        ctx.beginPath();
        ctx.arc(x, 0, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
  }
}

function drawLegend(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  scale = 1,
  legendTypes: readonly ElementType[] = ELEMENT_TYPES,
): void {
  if (legendTypes.length === 0) return;
  // Icons in ElementNode draw inside a ~28px-diameter circle (radius 14 native).
  // Match that visual size by scaling native units by 0.5*scale, same as the canvas.
  const iconScale = 0.5 * scale;
  const iconHalfWidth = 8 * scale;
  const lineHeight = 26 * scale;
  const paddingX = 16 * scale;
  const paddingY = 12 * scale;
  const titleHeight = 28 * scale;
  const fontSize = 13 * scale;
  const titleFont = `bold ${fontSize}px sans-serif`;
  const labelFont = `${fontSize}px sans-serif`;
  const gap = 8 * scale;
  const margin = 16 * scale;

  // Measure the widest label to size the box
  ctx.font = titleFont;
  let maxLabelWidth = ctx.measureText('Leyenda').width;
  ctx.font = labelFont;
  for (const type of legendTypes) {
    const w = ctx.measureText(ELEMENT_DISPLAY_NAMES[type]).width;
    if (w > maxLabelWidth) maxLabelWidth = w;
  }

  const boxWidth = paddingX * 2 + iconHalfWidth * 2 + gap + maxLabelWidth;
  const boxHeight = paddingY * 2 + titleHeight + legendTypes.length * lineHeight;

  const boxX = canvasWidth - boxWidth - margin;
  const boxY = canvasHeight - boxHeight - margin;

  // Semi-transparent dark background
  ctx.fillStyle = 'rgba(30, 30, 30, 0.82)';
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 6 * scale);
  ctx.fill();

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = titleFont;
  ctx.textBaseline = 'middle';
  ctx.fillText('Leyenda', boxX + paddingX, boxY + paddingY + titleHeight / 2);

  // Divider
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = Math.max(1, scale);
  ctx.beginPath();
  ctx.moveTo(boxX + paddingX, boxY + paddingY + titleHeight);
  ctx.lineTo(boxX + boxWidth - paddingX, boxY + paddingY + titleHeight);
  ctx.stroke();

  // Entries
  ctx.font = labelFont;
  legendTypes.forEach((type, index) => {
    const entryY = boxY + paddingY + titleHeight + index * lineHeight + lineHeight / 2;
    const iconCx = boxX + paddingX + iconHalfWidth;
    const textX = iconCx + iconHalfWidth + gap;

    ctx.save();
    ctx.translate(iconCx, entryY);
    ctx.scale(iconScale, iconScale);
    drawIconShape(ctx, type, ELEMENT_COLORS[type]);
    ctx.restore();

    ctx.fillStyle = '#ffffff';
    ctx.font = labelFont;
    ctx.fillText(ELEMENT_DISPLAY_NAMES[type], textX, entryY);
  });
}

async function buildAndDownload(
  dataUrl: string,
  filename: string,
  legendScale: number,
  legendTypes?: readonly ElementType[],
): Promise<void> {
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Failed to load stage image'));
    img.src = dataUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not get 2D context from canvas');
  }

  ctx.drawImage(img, 0, 0);
  drawLegend(ctx, canvas.width, canvas.height, legendScale, legendTypes);

  await new Promise<void>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Failed to convert canvas to blob'));
        return;
      }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      resolve();
    }, 'image/png');
  });
}

export async function exportAnnotatedImage(
  stageRef: React.RefObject<any>,
  _elements?: { type: ElementType }[]
): Promise<void> {
  const stage = stageRef.current;
  if (!stage) {
    throw new Error('Stage reference is not available');
  }

  const dataUrl: string = stage.toDataURL({ pixelRatio: 2 });
  await buildAndDownload(dataUrl, 'plano-electrico.png', 1);
}

export async function exportHighResImage(
  stageRef: React.RefObject<any>,
  floorPlanWidth: number,
  floorPlanHeight: number,
  project?: Project,
  selectedTypes?: ReadonlySet<ElementType>,
): Promise<void> {
  const stage = stageRef.current;
  if (!stage) {
    throw new Error('Stage reference is not available');
  }

  // Snapshot current viewport state so we can restore it after export.
  const prev = {
    scaleX: stage.scaleX(),
    scaleY: stage.scaleY(),
    x: stage.x(),
    y: stage.y(),
    width: stage.width(),
    height: stage.height(),
  };

  // If filtering is active, temporarily hide nodes whose type isn't selected.
  // We only filter when a project + non-trivial selection is provided.
  const hiddenNodes: { visible: (v?: boolean) => boolean }[] = [];
  const filterActive =
    !!project &&
    !!selectedTypes &&
    selectedTypes.size > 0 &&
    selectedTypes.size < ELEMENT_TYPES.length;

  if (filterActive && project && selectedTypes) {
    for (const el of project.elements) {
      if (el.blockId !== null) continue;
      if (!selectedTypes.has(el.type)) {
        const node = stage.findOne(`#${el.id}`);
        if (node && node.visible()) {
          node.visible(false);
          hiddenNodes.push(node);
        }
      }
    }
    for (const block of project.blocks) {
      const types = block.elementIds
        .map((id) => project.elements.find((e) => e.id === id)?.type)
        .filter((t): t is ElementType => !!t);
      const anyExcluded = types.some((t) => !selectedTypes.has(t));
      if (anyExcluded) {
        const node = stage.findOne(`#block-${block.id}`);
        if (node && node.visible()) {
          node.visible(false);
          hiddenNodes.push(node);
        }
      }
    }
  }

  let dataUrl: string;
  try {
    // Reset to a 1:1 view that covers the entire floor plan, so toDataURL
    // captures every annotation regardless of current pan/zoom.
    stage.scale({ x: 1, y: 1 });
    stage.position({ x: 0, y: 0 });
    stage.size({ width: floorPlanWidth, height: floorPlanHeight });
    stage.draw();
    dataUrl = stage.toDataURL({ pixelRatio: 2 });
  } finally {
    stage.scale({ x: prev.scaleX, y: prev.scaleY });
    stage.position({ x: prev.x, y: prev.y });
    stage.size({ width: prev.width, height: prev.height });
    // Restore visibility of nodes that were hidden for the export.
    for (const node of hiddenNodes) {
      node.visible(true);
    }
    stage.draw();
  }

  // Legend baseline was tuned for ~1200px-wide outputs; scale up for larger HD canvases.
  const legendScale = Math.max(1, Math.min(4, (floorPlanWidth * 2) / 1200));
  const legendTypes = filterActive
    ? ELEMENT_TYPES.filter((t) => selectedTypes!.has(t))
    : undefined;
  await buildAndDownload(
    dataUrl,
    'plano-electrico-hd.png',
    legendScale,
    legendTypes,
  );
}
