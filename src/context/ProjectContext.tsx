import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
  type Dispatch,
} from 'react';
import type {
  Project,
  ElectricalElement,
  Block,
  FloorPlan,
} from '../models/types';

export type ProjectAction =
  | { type: 'SET_FLOOR_PLAN'; floorPlan: FloorPlan }
  | { type: 'ADD_ELEMENT'; element: ElectricalElement }
  | { type: 'MOVE_ELEMENT'; id: string; x: number; y: number }
  | { type: 'DELETE_ELEMENT'; id: string }
  | { type: 'ADD_BLOCK'; block: Block; elementIds: string[] }
  | { type: 'REMOVE_BLOCK'; blockId: string }
  | {
      type: 'UPDATE_BLOCK';
      block: Block;
      updatedElements: ElectricalElement[];
    }
  | { type: 'UPDATE_ELEMENT'; element: ElectricalElement }
  | {
      type: 'RESIZE_ELEMENT';
      id: string;
      x: number;
      y: number;
      length: number;
      angle: number;
    }
  | { type: 'MOVE_BLOCK'; blockId: string; dx: number; dy: number }
  | {
      type: 'PAIR_ELEMENTS';
      blockId: string;
      pairId: string;
      elementIds: [string, string];
    }
  | { type: 'UNPAIR_ELEMENTS'; blockId: string; pairId: string }
  | { type: 'RESTORE_STATE'; project: Project }
  | { type: 'RESET' };

const initialProject: Project = {
  floorPlan: null,
  elements: [],
  blocks: [],
  lastModified: new Date().toISOString(),
};

function projectReducer(state: Project, action: ProjectAction): Project {
  const now = new Date().toISOString();
  switch (action.type) {
    case 'SET_FLOOR_PLAN':
      return {
        ...state,
        floorPlan: action.floorPlan,
        elements: [],
        blocks: [],
        lastModified: now,
      };

    case 'ADD_ELEMENT':
      return {
        ...state,
        elements: [...state.elements, action.element],
        lastModified: now,
      };

    case 'MOVE_ELEMENT':
      return {
        ...state,
        elements: state.elements.map((el) =>
          el.id === action.id ? { ...el, x: action.x, y: action.y } : el,
        ),
        lastModified: now,
      };

    case 'DELETE_ELEMENT': {
      const remainingElements = state.elements.filter(
        (el) => el.id !== action.id,
      );
      const updatedBlocks = state.blocks
        .map((block) => ({
          ...block,
          elementIds: block.elementIds.filter((eid) => eid !== action.id),
          pairs: block.pairs.filter(
            (p) => !p.elementIds.includes(action.id),
          ),
        }))
        .filter((block) => block.elementIds.length >= 2);
      // Clean up orphaned blockIds: if a block was dissolved,
      // reset blockId to null for its remaining elements
      const validBlockIds = new Set(updatedBlocks.map((b) => b.id));
      const cleanedElements = remainingElements.map((el) =>
        el.blockId && !validBlockIds.has(el.blockId)
          ? { ...el, blockId: null }
          : el,
      );
      return {
        ...state,
        elements: cleanedElements,
        blocks: updatedBlocks,
        lastModified: now,
      };
    }

    case 'ADD_BLOCK': {
      const updatedElements = state.elements.map((el) =>
        action.elementIds.includes(el.id)
          ? { ...el, blockId: action.block.id }
          : el,
      );
      return {
        ...state,
        elements: updatedElements,
        blocks: [...state.blocks, action.block],
        lastModified: now,
      };
    }

    case 'REMOVE_BLOCK': {
      const updatedElements = state.elements.map((el) =>
        el.blockId === action.blockId ? { ...el, blockId: null } : el,
      );
      return {
        ...state,
        elements: updatedElements,
        blocks: state.blocks.filter((b) => b.id !== action.blockId),
        lastModified: now,
      };
    }

    case 'UPDATE_BLOCK': {
      return {
        ...state,
        blocks: state.blocks.map((b) =>
          b.id === action.block.id ? action.block : b,
        ),
        elements: state.elements.map((el) => {
          const updated = action.updatedElements.find((u) => u.id === el.id);
          return updated ?? el;
        }),
        lastModified: now,
      };
    }

    case 'UPDATE_ELEMENT':
      return {
        ...state,
        elements: state.elements.map((el) =>
          el.id === action.element.id ? action.element : el,
        ),
        lastModified: now,
      };

    case 'RESIZE_ELEMENT':
      return {
        ...state,
        elements: state.elements.map((el) =>
          el.id === action.id
            ? {
                ...el,
                x: action.x,
                y: action.y,
                length: action.length,
                angle: action.angle,
              }
            : el,
        ),
        lastModified: now,
      };

    case 'PAIR_ELEMENTS': {
      const block = state.blocks.find((b) => b.id === action.blockId);
      if (!block) return state;
      // Skip if either element is already paired in this block
      const alreadyPaired = block.pairs.some((p) =>
        p.elementIds.some((id) => action.elementIds.includes(id)),
      );
      if (alreadyPaired) return state;
      return {
        ...state,
        blocks: state.blocks.map((b) =>
          b.id === action.blockId
            ? {
                ...b,
                pairs: [
                  ...b.pairs,
                  { id: action.pairId, elementIds: action.elementIds },
                ],
              }
            : b,
        ),
        lastModified: now,
      };
    }

    case 'UNPAIR_ELEMENTS': {
      return {
        ...state,
        blocks: state.blocks.map((b) =>
          b.id === action.blockId
            ? { ...b, pairs: b.pairs.filter((p) => p.id !== action.pairId) }
            : b,
        ),
        lastModified: now,
      };
    }

    case 'MOVE_BLOCK': {
      const block = state.blocks.find((b) => b.id === action.blockId);
      if (!block) return state;
      const movedBlock = {
        ...block,
        x: block.x + action.dx,
        y: block.y + action.dy,
      };
      const movedElements = state.elements.map((el) =>
        el.blockId === action.blockId
          ? { ...el, x: el.x + action.dx, y: el.y + action.dy }
          : el,
      );
      return {
        ...state,
        blocks: state.blocks.map((b) =>
          b.id === action.blockId ? movedBlock : b,
        ),
        elements: movedElements,
        lastModified: now,
      };
    }

    case 'RESTORE_STATE':
      return { ...action.project };

    case 'RESET':
      return { ...initialProject, lastModified: now };

    default:
      return state;
  }
}

interface ProjectContextValue {
  project: Project;
  dispatch: Dispatch<ProjectAction>;
}

const ProjectContext = createContext<ProjectContextValue | null>(null);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [project, dispatch] = useReducer(projectReducer, initialProject);

  return (
    <ProjectContext.Provider value={{ project, dispatch }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProjectContext(): ProjectContextValue {
  const ctx = useContext(ProjectContext);
  if (!ctx) {
    throw new Error('useProjectContext must be used within ProjectProvider');
  }
  return ctx;
}
