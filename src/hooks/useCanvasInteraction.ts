import { useState, useCallback } from 'react';
import type Konva from 'konva';

interface CanvasState {
  stageScale: number;
  stageX: number;
  stageY: number;
}

export function useCanvasInteraction() {
  const [canvasState, setCanvasState] = useState<CanvasState>({
    stageScale: 1,
    stageX: 0,
    stageY: 0,
  });

  const handleWheel = useCallback((e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();
    const stage = e.target.getStage();
    if (!stage) return;

    const scaleBy = 1.08;
    const oldScale = stage.scaleX();
    const pointer = stage.getPointerPosition();
    if (!pointer) return;

    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    };

    const direction = e.evt.deltaY > 0 ? -1 : 1;
    const newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy;
    const clampedScale = Math.max(0.1, Math.min(10, newScale));

    setCanvasState({
      stageScale: clampedScale,
      stageX: pointer.x - mousePointTo.x * clampedScale,
      stageY: pointer.y - mousePointTo.y * clampedScale,
    });
  }, []);

  return { canvasState, setCanvasState, handleWheel };
}
