import { useState, useCallback } from 'react';
import { UndoRedoService } from '../services/undoRedoService';
import type { UndoableAction } from '../models/types';

export function useUndoRedo() {
  const [service] = useState(() => new UndoRedoService());
  const [, setVersion] = useState(0);

  const pushAction = useCallback(
    (action: UndoableAction) => {
      service.push(action);
      setVersion((v) => v + 1);
    },
    [service],
  );

  const undo = useCallback((): UndoableAction | null => {
    const action = service.undo();
    if (action !== null) setVersion((v) => v + 1);
    return action;
  }, [service]);

  const redo = useCallback((): UndoableAction | null => {
    const action = service.redo();
    if (action !== null) setVersion((v) => v + 1);
    return action;
  }, [service]);

  const canUndo = service.canUndo();
  const canRedo = service.canRedo();

  const clearHistory = useCallback(() => {
    service.clear();
    setVersion((v) => v + 1);
  }, [service]);

  return { pushAction, undo, redo, canUndo, canRedo, clearHistory };
}
