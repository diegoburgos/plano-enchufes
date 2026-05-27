import type { UndoableAction } from '../models/types';

export class UndoRedoService {
  private history: UndoableAction[] = [];
  private pointer: number = -1;

  push(action: UndoableAction): void {
    // Truncate any future actions beyond the current pointer
    this.history = this.history.slice(0, this.pointer + 1);
    this.history.push(action);
    this.pointer = this.history.length - 1;
  }

  undo(): UndoableAction | null {
    if (!this.canUndo()) return null;
    const action = this.history[this.pointer];
    this.pointer -= 1;
    return action;
  }

  redo(): UndoableAction | null {
    if (!this.canRedo()) return null;
    this.pointer += 1;
    return this.history[this.pointer];
  }

  canUndo(): boolean {
    return this.pointer >= 0;
  }

  canRedo(): boolean {
    return this.pointer < this.history.length - 1;
  }

  clear(): void {
    this.history = [];
    this.pointer = -1;
  }
}
