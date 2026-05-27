# Contract: UI Interaction Patterns

## Canvas Interactions

| User Action               | Mode/State         | Result                                        |
|---------------------------|--------------------|-----------------------------------------------|
| Click on canvas           | No tool selected   | Pan mode (click-drag to move viewport)        |
| Click on canvas           | Tool selected      | Place element of selected type at click pos   |
| Scroll wheel              | Any                | Zoom in/out centered on cursor position       |
| Pinch gesture             | Any (touch)        | Zoom in/out centered on pinch midpoint        |
| Click on element          | No tool selected   | Select element (highlight)                    |
| Click on block            | No tool selected   | Select entire block (highlight all members)   |
| Right-click on block      | Any                | Context menu: list individual elements        |
| Context menu → element    | Any                | Select that individual element within block   |
| Drag selected element     | Element selected   | Move element to new position                  |
| Drag selected block       | Block selected     | Move all elements in block together           |
| Drag element away (block) | Element in block   | Detach element, make standalone               |
| Delete key                | Element selected   | Remove element from plan                      |
| Delete key                | Block selected     | Remove entire block and all its elements      |
| Click empty space         | Element selected   | Deselect current selection                    |
| Ctrl+Z                    | Any                | Undo last action                              |
| Ctrl+Y                    | Any                | Redo last undone action                       |
| Alt+Click on canvas       | Tool selected      | Place element without auto-grouping           |

## Auto-Grouping Rules

| Condition                                     | Result                               |
|-----------------------------------------------|--------------------------------------|
| Place element within 40px of standalone elem  | Create new block (2 elements)        |
| Place element within 40px of block (< 4 elem) | Add element to existing block        |
| Place element within 40px of block (4 elem)   | Place as standalone nearby           |
| Alt+Click near any element/block              | Always place as standalone           |
| Drag element onto standalone element          | Create new block (2 elements)        |
| Drag element onto block (< 4 elements)        | Add element to block                 |

Proximity threshold: 40px in floor plan coordinates (zoom-
independent).

## Toolbar States

| State           | Cursor         | Click Behavior                |
|-----------------|----------------|-------------------------------|
| No tool         | Default/grab   | Select or pan                 |
| Enchufe         | Crosshair+icon | Place enchufe at click pos    |
| Interruptor     | Crosshair+icon | Place interruptor             |
| Int. conmutado  | Crosshair+icon | Place interruptor conmutado   |
| Int. persianas  | Crosshair+icon | Place interruptor persianas   |
| Toma ethernet   | Crosshair+icon | Place toma de ethernet        |
| Toma televisión | Crosshair+icon | Place toma de televisión      |

Clicking the active tool again deselects it (returns to no tool).

## Keyboard Shortcuts

| Shortcut   | Action                           |
|------------|----------------------------------|
| Ctrl+Z     | Undo                             |
| Ctrl+Y     | Redo                             |
| Delete     | Delete selected element/block    |
| Backspace  | Delete selected element/block    |
| Escape     | Deselect tool / deselect element |
| Alt+Click  | Place without auto-grouping      |
