import { useRef, useEffect, useState } from 'react';
import { Stage, Layer } from 'react-konva';
import type Konva from 'konva';
import { v4 as uuidv4 } from 'uuid';
import { FloorPlanImage } from './FloorPlanImage';
import { ElementNode } from './ElementNode';
import { BlockNode } from './BlockNode';
import { ContextMenu } from './ContextMenu';
import { useCanvasInteraction } from '../../hooks/useCanvasInteraction';
import { useProject } from '../../hooks/useProject';
import { useUndoRedo } from '../../hooks/useUndoRedo';
import {
  findNearbyTarget,
  canAddToBlock,
  computeBlockCenter,
} from '../../services/blockService';
import type { SelectedTool, Selection } from '../../models/types';

interface FloorPlanCanvasProps {
  selectedTool: SelectedTool;
  onToolUsed: () => void;
  selection: Selection | null;
  onSelectionChange: (sel: Selection | null) => void;
  stageRef: React.RefObject<any>;
}

export function FloorPlanCanvas({
  selectedTool,
  onToolUsed,
  selection,
  onSelectionChange,
  stageRef,
}: FloorPlanCanvasProps) {
  const { project, addElement, moveElement, deleteElement, dispatch } =
    useProject();
  const { pushAction, undo, redo } = useUndoRedo();
  const { canvasState, handleWheel } = useCanvasInteraction();
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [contextMenu, setContextMenu] = useState<{
    blockId: string;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    function updateSize() {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    }
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (!selection) return;
        if (selection.type === 'element') {
          const el = project.elements.find((el) => el.id === selection.id);
          if (el) {
            pushAction({
              type: 'DELETE_ELEMENT',
              forward: { id: el.id },
              inverse: { element: { ...el } },
            });
            deleteElement(el.id);
            onSelectionChange(null);
          }
        } else if (selection.type === 'block') {
          const block = project.blocks.find((b) => b.id === selection.id);
          if (block) {
            const blockElements = project.elements.filter(
              (el) => el.blockId === block.id,
            );
            pushAction({
              type: 'DISSOLVE_BLOCK',
              forward: { blockId: block.id },
              inverse: { block: { ...block }, elements: [...blockElements] },
            });
            block.elementIds.forEach((eid) => deleteElement(eid));
            onSelectionChange(null);
          }
        }
      }
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z') {
          e.preventDefault();
          const action = undo();
          if (action) applyInverse(action);
        }
        if (e.key === 'y') {
          e.preventDefault();
          const action = redo();
          if (action) applyForward(action);
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  function applyInverse(action: { type: string; inverse: any }) {
    const inv = action.inverse;
    switch (action.type) {
      case 'PLACE_ELEMENT':
        dispatch({ type: 'DELETE_ELEMENT', id: inv.id });
        break;
      case 'MOVE_ELEMENT':
        dispatch({ type: 'MOVE_ELEMENT', id: inv.id, x: inv.x, y: inv.y });
        break;
      case 'DELETE_ELEMENT':
        dispatch({ type: 'ADD_ELEMENT', element: inv.element });
        break;
      case 'MOVE_BLOCK':
        dispatch({
          type: 'MOVE_BLOCK',
          blockId: inv.blockId,
          dx: -inv.dx,
          dy: -inv.dy,
        });
        break;
      case 'PAIR_ELEMENTS':
        dispatch({
          type: 'UNPAIR_ELEMENTS',
          blockId: inv.blockId,
          pairId: inv.pairId,
        });
        break;
      case 'UNPAIR_ELEMENTS':
        dispatch({
          type: 'PAIR_ELEMENTS',
          blockId: inv.blockId,
          pairId: inv.pairId,
          elementIds: inv.elementIds,
        });
        break;
      case 'RESIZE_ELEMENT':
        dispatch({
          type: 'RESIZE_ELEMENT',
          id: inv.id,
          x: inv.x,
          y: inv.y,
          length: inv.length,
          angle: inv.angle,
        });
        break;
    }
    onSelectionChange(null);
  }

  function applyForward(action: { type: string; forward: any }) {
    const fwd = action.forward;
    switch (action.type) {
      case 'PLACE_ELEMENT':
        dispatch({ type: 'ADD_ELEMENT', element: fwd.element });
        break;
      case 'MOVE_ELEMENT':
        dispatch({ type: 'MOVE_ELEMENT', id: fwd.id, x: fwd.x, y: fwd.y });
        break;
      case 'DELETE_ELEMENT':
        dispatch({ type: 'DELETE_ELEMENT', id: fwd.id });
        break;
      case 'MOVE_BLOCK':
        dispatch({
          type: 'MOVE_BLOCK',
          blockId: fwd.blockId,
          dx: fwd.dx,
          dy: fwd.dy,
        });
        break;
      case 'PAIR_ELEMENTS':
        dispatch({
          type: 'PAIR_ELEMENTS',
          blockId: fwd.blockId,
          pairId: fwd.pairId,
          elementIds: fwd.elementIds,
        });
        break;
      case 'UNPAIR_ELEMENTS':
        dispatch({
          type: 'UNPAIR_ELEMENTS',
          blockId: fwd.blockId,
          pairId: fwd.pairId,
        });
        break;
      case 'RESIZE_ELEMENT':
        dispatch({
          type: 'RESIZE_ELEMENT',
          id: fwd.id,
          x: fwd.x,
          y: fwd.y,
          length: fwd.length,
          angle: fwd.angle,
        });
        break;
    }
    onSelectionChange(null);
  }

  function getFloorPlanCoords(stage: Konva.Stage) {
    const pointer = stage.getPointerPosition();
    if (!pointer) return null;
    const transform = stage.getAbsoluteTransform().copy().invert();
    const pos = transform.point(pointer);
    return pos;
  }

  function handleStageClick(e: Konva.KonvaEventObject<MouseEvent>) {
    const stage = e.target.getStage()!;

    // When a tool is selected, always place — even if clicking on an existing element
    if (selectedTool && project.floorPlan) {
      const pos = getFloorPlanCoords(stage);
      if (!pos) return;

      const x = pos.x;
      const y = pos.y;
      const clampedX = Math.max(0, Math.min(project.floorPlan.width, x));
      const clampedY = Math.max(0, Math.min(project.floorPlan.height, y));

      const bypassGrouping = e.evt.altKey;

      if (!bypassGrouping) {
        const nearby = findNearbyTarget(
          project.elements,
          project.blocks,
          clampedX,
          clampedY,
          selectedTool,
        );

        if (nearby?.type === 'element') {
          // Create new block with both elements
          const newElementId = uuidv4();
          const newElement = {
            id: newElementId,
            type: selectedTool,
            x: clampedX,
            y: clampedY,
            blockId: null as string | null,
          };
          dispatch({ type: 'ADD_ELEMENT', element: newElement });

          const blockId = uuidv4();
          const elementIds = [nearby.element.id, newElementId];
          const center = computeBlockCenter(
            [...project.elements, newElement],
            elementIds,
          );
          dispatch({
            type: 'ADD_BLOCK',
            block: {
              id: blockId,
              elementIds,
              pairs: [],
              x: center.x,
              y: center.y,
            },
            elementIds,
          });

          pushAction({
            type: 'CREATE_BLOCK',
            forward: { element: newElement, blockId, elementIds },
            inverse: { blockId, elementId: newElementId },
          });

          onToolUsed();
          return;
        }

        if (nearby?.type === 'block' && canAddToBlock(nearby.block)) {
          const newElementId = uuidv4();
          const newElement = {
            id: newElementId,
            type: selectedTool,
            x: clampedX,
            y: clampedY,
            blockId: nearby.block.id,
          };
          dispatch({ type: 'ADD_ELEMENT', element: newElement });

          const updatedElementIds = [
            ...nearby.block.elementIds,
            newElementId,
          ];
          const center = computeBlockCenter(
            [...project.elements, newElement],
            updatedElementIds,
          );
          dispatch({
            type: 'UPDATE_BLOCK',
            block: {
              ...nearby.block,
              elementIds: updatedElementIds,
              x: center.x,
              y: center.y,
            },
            updatedElements: [newElement],
          });

          pushAction({
            type: 'ADD_TO_BLOCK',
            forward: { blockId: nearby.block.id, elementId: newElementId },
            inverse: { blockId: nearby.block.id, elementId: newElementId },
          });

          onToolUsed();
          return;
        }
      }

      // Place standalone element
      const newId = addElement(selectedTool, clampedX, clampedY);
      pushAction({
        type: 'PLACE_ELEMENT',
        forward: {
          element: {
            id: newId,
            type: selectedTool,
            x: clampedX,
            y: clampedY,
            blockId: null,
          },
        },
        inverse: { id: newId },
      });
      onToolUsed();
      return;
    }

    // Only deselect when clicking on empty stage (no tool, no element hit)
    if (e.target === stage) {
      onSelectionChange(null);
      setContextMenu(null);
    }
  }

  function handleElementSelect(id: string) {
    onSelectionChange({ type: 'element', id });
    setContextMenu(null);
  }

  function handleBlockSelect(blockId: string) {
    onSelectionChange({ type: 'block', id: blockId });
    setContextMenu(null);
  }

  function handleElementDragEnd(id: string, x: number, y: number) {
    if (!project.floorPlan) return;
    const el = project.elements.find((e) => e.id === id);
    if (!el) return;
    const clampedX = Math.max(0, Math.min(project.floorPlan.width, x));
    const clampedY = Math.max(0, Math.min(project.floorPlan.height, y));
    pushAction({
      type: 'MOVE_ELEMENT',
      forward: { id, x: clampedX, y: clampedY },
      inverse: { id, x: el.x, y: el.y },
    });
    moveElement(id, clampedX, clampedY);
  }

  function handleBlockDragEnd(blockId: string, dx: number, dy: number) {
    pushAction({
      type: 'MOVE_BLOCK',
      forward: { blockId, dx, dy },
      inverse: { blockId, dx, dy },
    });
    dispatch({ type: 'MOVE_BLOCK', blockId, dx, dy });
  }

  function handleElementResize(
    id: string,
    next: { x: number; y: number; length: number; angle: number },
    prev: { x: number; y: number; length: number; angle: number },
  ) {
    pushAction({
      type: 'RESIZE_ELEMENT',
      forward: { id, ...next },
      inverse: { id, ...prev },
    });
    dispatch({
      type: 'RESIZE_ELEMENT',
      id,
      x: next.x,
      y: next.y,
      length: next.length,
      angle: next.angle,
    });
  }

  function handleBlockContextMenu(
    blockId: string,
    x: number,
    y: number,
  ) {
    setContextMenu({ blockId, x, y });
  }

  const standaloneElements = project.elements.filter((el) => !el.blockId);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', position: 'relative' }}
      tabIndex={0}
    >
      <Stage
        ref={stageRef}
        width={dimensions.width}
        height={dimensions.height}
        scaleX={canvasState.stageScale}
        scaleY={canvasState.stageScale}
        x={canvasState.stageX}
        y={canvasState.stageY}
        onWheel={handleWheel}
        onClick={handleStageClick}
        draggable={!selectedTool}
        style={{ cursor: selectedTool ? 'crosshair' : 'grab' }}
      >
        <Layer listening={false}>
          {project.floorPlan && (
            <FloorPlanImage dataUrl={project.floorPlan.dataUrl} />
          )}
        </Layer>
        <Layer>
          {standaloneElements.map((el) => (
            <ElementNode
              key={el.id}
              element={el}
              isSelected={
                selection?.type === 'element' && selection.id === el.id
              }
              onSelect={handleElementSelect}
              onDragEnd={handleElementDragEnd}
              onResize={handleElementResize}
              draggable={
                !selectedTool &&
                selection?.type === 'element' &&
                selection.id === el.id
              }
              toolActive={!!selectedTool}
              standalone
            />
          ))}
          {project.blocks.map((block) => (
            <BlockNode
              key={block.id}
              block={block}
              elements={project.elements}
              isSelected={
                selection?.type === 'block' && selection.id === block.id
              }
              onSelect={handleBlockSelect}
              onDragEnd={handleBlockDragEnd}
              onContextMenu={handleBlockContextMenu}
              draggable={
                !selectedTool &&
                selection?.type === 'block' &&
                selection.id === block.id
              }
              toolActive={!!selectedTool}
            />
          ))}
        </Layer>
      </Stage>
      {contextMenu && (() => {
        const block = project.blocks.find(
          (b) => b.id === contextMenu.blockId,
        );
        if (!block) return null;
        const blockElements = block.elementIds
          .map((id) => project.elements.find((el) => el.id === id))
          .filter(Boolean) as typeof project.elements;
        return (
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            block={block}
            elements={blockElements}
            onSelectElement={(id) => {
              onSelectionChange({ type: 'element', id });
              setContextMenu(null);
            }}
            onCreatePair={(blockId, elementIds) => {
              const pairId = uuidv4();
              dispatch({
                type: 'PAIR_ELEMENTS',
                blockId,
                pairId,
                elementIds,
              });
              pushAction({
                type: 'PAIR_ELEMENTS',
                forward: { blockId, pairId, elementIds },
                inverse: { blockId, pairId },
              });
            }}
            onRemovePair={(blockId, pairId) => {
              const targetBlock = project.blocks.find((b) => b.id === blockId);
              const pair = targetBlock?.pairs.find((p) => p.id === pairId);
              if (!pair) return;
              dispatch({ type: 'UNPAIR_ELEMENTS', blockId, pairId });
              pushAction({
                type: 'UNPAIR_ELEMENTS',
                forward: { blockId, pairId },
                inverse: { blockId, pairId, elementIds: pair.elementIds },
              });
            }}
            onClose={() => setContextMenu(null)}
          />
        );
      })()}
    </div>
  );
}
