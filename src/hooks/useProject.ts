import { v4 as uuidv4 } from 'uuid';
import { useProjectContext } from '../context/ProjectContext';
import {
  TIRA_LED_DEFAULT_ANGLE,
  TIRA_LED_DEFAULT_LENGTH,
  type ElectricalElement,
  type ElementType,
  type FloorPlan,
} from '../models/types';

export function useProject() {
  const { project, dispatch } = useProjectContext();

  function setFloorPlan(floorPlan: FloorPlan) {
    dispatch({ type: 'SET_FLOOR_PLAN', floorPlan });
  }

  function addElement(type: ElementType, x: number, y: number): string {
    const id = uuidv4();
    const element: ElectricalElement = { id, type, x, y, blockId: null };
    if (type === 'tira_led') {
      element.length = TIRA_LED_DEFAULT_LENGTH;
      element.angle = TIRA_LED_DEFAULT_ANGLE;
    }
    dispatch({ type: 'ADD_ELEMENT', element });
    return id;
  }

  function moveElement(id: string, x: number, y: number) {
    dispatch({ type: 'MOVE_ELEMENT', id, x, y });
  }

  function deleteElement(id: string) {
    dispatch({ type: 'DELETE_ELEMENT', id });
  }

  function reset() {
    dispatch({ type: 'RESET' });
  }

  return {
    project,
    dispatch,
    setFloorPlan,
    addElement,
    moveElement,
    deleteElement,
    reset,
  };
}
