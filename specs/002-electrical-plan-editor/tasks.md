---

description: "Task list for Electrical Plan Editor feature implementation"
---

# Tasks: Electrical Plan Editor

**Input**: Design documents from `/specs/002-electrical-plan-editor/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: No tests — manual browser testing only (per constitution Principle III).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project (frontend only)**: `src/` at repository root
- Paths use the project structure from plan.md

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create the project skeleton, install dependencies, configure tooling.

- [x] T001 Initialize Vite + React + TypeScript project with `npm create vite@latest . -- --template react-ts` and configure vite.config.ts
- [x] T002 Install runtime dependencies: konva, react-konva, jszip, uuid and their type declarations in package.json
- [x] T003 [P] Configure ESLint in .eslintrc.json and Prettier in .prettierrc with consistent formatting rules
- [x] T004 [P] Create project directory structure: src/components/Canvas/, src/components/Toolbar/, src/components/Inventory/, src/components/Export/, src/components/common/, src/models/, src/services/, src/hooks/, src/context/, src/icons/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core types, state management, and app shell that ALL user stories depend on.

**CRITICAL**: No user story work can begin until this phase is complete.

- [x] T005 Define all TypeScript types in src/models/types.ts: ElementType enum, ElectricalElement, Block, FloorPlan, Project, UndoableAction, ActionType (per data-model.md)
- [x] T006 [P] Implement ProjectContext provider in src/context/ProjectContext.tsx with useReducer for project state (elements, blocks, floorPlan, lastModified)
- [x] T007 [P] Create useProject hook in src/hooks/useProject.ts exposing reducer dispatch actions: addElement, moveElement, deleteElement, setFloorPlan, addBlock, removeBlock, updateBlock
- [x] T008 Create App shell in src/App.tsx with layout structure (toolbar area, canvas area, side panel area) and base styles in src/App.module.css and src/index.css
- [x] T009 [P] Create useBeforeUnload hook in src/hooks/useBeforeUnload.ts (beforeunload event warning when project has unsaved changes)

**Checkpoint**: Foundation ready — user story implementation can now begin.

---

## Phase 3: User Story 1 — Upload Floor Plan and Place Elements (Priority: P1) MVP

**Goal**: User can upload a JPG floor plan, view it on an interactive canvas with zoom/pan, select one of six element types from a toolbar, and click to place elements.

**Independent Test**: Upload a JPG image, zoom/pan the canvas, select each of the six element types, place them on the plan, verify each renders with a distinct icon.

### Implementation for User Story 1

- [x] T010 [P] [US1] Create six SVG icon components in src/icons/: EnchufeIcon.tsx, InterruptorIcon.tsx, InterruptorConmutadoIcon.tsx, InterruptorPersianasIcon.tsx, TomaEthernetIcon.tsx, TomaTelevisionIcon.tsx (per research.md icon assignments, with aria-label props)
- [x] T011 [P] [US1] Create UploadButton component in src/components/common/UploadButton.tsx (accept JPG only, validate MIME type image/jpeg, reject files >20 MB, display ErrorMessage on invalid input)
- [x] T012 [P] [US1] Create ErrorMessage component in src/components/common/ErrorMessage.tsx (dismissible error banner, Spanish text)
- [x] T013 [US1] Create FloorPlanImage component in src/components/Canvas/FloorPlanImage.tsx (Konva Image node on background layer, loads uploaded JPG)
- [x] T014 [US1] Create useCanvasInteraction hook in src/hooks/useCanvasInteraction.ts (zoom via scroll wheel centered on cursor, pan via click-drag when no tool selected, pinch-to-zoom for touch)
- [x] T015 [US1] Create FloorPlanCanvas component in src/components/Canvas/FloorPlanCanvas.tsx (Konva Stage with two layers: background image layer + interactive elements layer, wire useCanvasInteraction for zoom/pan)
- [x] T016 [P] [US1] Create Toolbar component in src/components/Toolbar/Toolbar.tsx and ToolButton component in src/components/Toolbar/ToolButton.tsx (six tool buttons with icons, active state highlight, click-to-toggle, Escape to deselect)
- [x] T017 [US1] Create ElementNode component in src/components/Canvas/ElementNode.tsx (render element icon at x,y position on canvas, scale with zoom, Konva Group with icon SVG rendered as Konva shapes)
- [x] T018 [US1] Implement element placement logic in FloorPlanCanvas.tsx (when tool selected + click on canvas → create new ElectricalElement at click position in floor plan coordinates, constrain to image bounds, dispatch addElement)
- [x] T019 [US1] Integrate all US1 components into App.tsx: UploadButton in header, Toolbar in sidebar, FloorPlanCanvas as main area, render all elements from project state

**Checkpoint**: User can upload a floor plan, zoom/pan, and place all six element types. MVP is functional.

---

## Phase 4: User Story 2 — Edit, Move, and Delete Elements (Priority: P2)

**Goal**: User can select elements, drag them to new positions, delete them, and undo/redo actions.

**Independent Test**: Place elements, click to select (verify highlight), drag to move, press Delete to remove, Ctrl+Z to undo, Ctrl+Y to redo.

### Implementation for User Story 2

- [x] T020 [US2] Add selection state and visual highlight to ElementNode in src/components/Canvas/ElementNode.tsx (click to select, blue border/glow on selected, click empty space to deselect)
- [x] T021 [US2] Implement drag-and-drop movement for standalone elements in src/components/Canvas/ElementNode.tsx (Konva draggable prop, onDragEnd dispatches moveElement with new position, constrain to image bounds)
- [x] T022 [US2] Implement element deletion in src/components/Canvas/FloorPlanCanvas.tsx (listen for Delete/Backspace keydown when element selected, dispatch deleteElement, add visible delete button in toolbar area)
- [x] T023 [US2] Implement deselection on empty space click and Escape key in src/components/Canvas/FloorPlanCanvas.tsx
- [x] T024 [US2] Implement undoRedoService in src/services/undoRedoService.ts (command pattern: action history array, pointer index, push/undo/redo/clear methods, per data-model.md action types)
- [x] T025 [US2] Create useUndoRedo hook in src/hooks/useUndoRedo.ts (wraps undoRedoService, records actions from project reducer, exposes undo/redo/canUndo/canRedo)
- [x] T026 [US2] Wire keyboard shortcuts into FloorPlanCanvas.tsx: Ctrl+Z → undo, Ctrl+Y → redo, Escape → deselect tool and element

**Checkpoint**: Full CRUD on elements with undo/redo. User Stories 1 AND 2 are independently functional.

---

## Phase 5: User Story 3 — Group Elements into Blocks (Priority: P3)

**Goal**: Elements placed near each other auto-group into blocks (max 4). Blocks display as compact grids, move as a unit. Right-click context menu for individual element access. Alt+Click to bypass grouping.

**Independent Test**: Place two elements near each other → block forms (1x2 grid). Add third and fourth → 2x2 grid. Try fifth → placed independently. Click block → all selected, drag moves unit. Right-click → context menu lists elements. Drag individual element away → detached.

### Implementation for User Story 3

- [x] T027 [US3] Implement blockService in src/services/blockService.ts: findNearbyElementOrBlock (40px threshold in floor plan coords), createBlock, addToBlock, detachFromBlock, dissolveBlock, canAddToBlock (max 4 check)
- [x] T028 [US3] Create BlockNode component in src/components/Canvas/BlockNode.tsx (Konva Group rendering 1x2 grid for 2 elements, 2x2 grid for 3-4 elements, each cell shows the member element's icon)
- [x] T029 [US3] Integrate auto-grouping into element placement in FloorPlanCanvas.tsx (on place: call blockService.findNearbyElementOrBlock, if match and canAdd → group, else place standalone)
- [x] T030 [US3] Implement block selection and dragging in BlockNode.tsx (click selects entire block with highlight, Konva draggable on group, onDragEnd updates all member element positions by delta)
- [x] T031 [US3] Create ContextMenu component in src/components/Canvas/ContextMenu.tsx (HTML overlay positioned at right-click point, lists block's elements by type name, click item selects that element)
- [x] T032 [US3] Implement element detachment from block: when individual element (selected via context menu) is dragged beyond 40px from block center → call blockService.detachFromBlock, dissolve block if only 1 element remains
- [x] T033 [US3] Implement Alt+Click bypass in FloorPlanCanvas.tsx (detect altKey on click event, skip auto-grouping, always place as standalone)
- [x] T034 [US3] Add block-related actions to undo/redo in useUndoRedo.ts: CREATE_BLOCK, ADD_TO_BLOCK, DETACH_FROM_BLOCK, DISSOLVE_BLOCK, MOVE_BLOCK (record forward + inverse data per data-model.md)

**Checkpoint**: Blocks fully functional. All user stories 1-3 work independently.

---

## Phase 6: User Story 4 — Element Inventory (Priority: P4)

**Goal**: A toggleable side panel shows real-time count of each element type, including elements inside blocks.

**Independent Test**: Place elements of various types, open inventory panel, verify counts match. Add/delete elements, verify counts update instantly. Elements in blocks counted individually.

### Implementation for User Story 4

- [x] T035 [US4] Create InventoryPanel component in src/components/Inventory/InventoryPanel.tsx (list each ElementType with icon, Spanish display name, and count; derive counts from project state elements array grouped by type)
- [x] T036 [US4] Add inventory panel toggle button to App.tsx layout (sidebar or collapsible panel, default hidden, toggle visibility)
- [x] T037 [US4] Style InventoryPanel with src/components/Inventory/InventoryPanel.module.css (responsive for desktop and tablet, clean list layout with icons aligned)

**Checkpoint**: Inventory shows accurate real-time counts. Stories 1-4 all functional.

---

## Phase 7: User Story 5 — Export and Import Project (Priority: P5)

**Goal**: User can export project as a single .enchufes file (ZIP with embedded JPG + JSON metadata) and import it back to restore full state.

**Independent Test**: Place elements and blocks, export .enchufes file, close app, reopen, import file → all elements and blocks restored exactly. Modify and re-export.

### Implementation for User Story 5

- [x] T038 [US5] Implement project export in src/services/projectService.ts: serialize project state to project.json (per contracts/project-file-format.md schema), package with floorplan.jpg into ZIP using JSZip, trigger download as .enchufes file
- [x] T039 [US5] Implement project import in src/services/projectService.ts: read .enchufes ZIP file, extract and validate project.json against schema, extract floorplan.jpg, validate JPEG, restore project state; on validation failure display error without altering current workspace
- [x] T040 [P] [US5] Create ExportProjectButton component in src/components/Export/ExportProjectButton.tsx (calls projectService.export, "Exportar proyecto" label)
- [x] T041 [P] [US5] Create ImportProjectButton component in src/components/Export/ImportProjectButton.tsx (file input for .enchufes files, calls projectService.import)
- [x] T042 [US5] Create ConfirmDialog component in src/components/common/ConfirmDialog.tsx (modal dialog with message, confirm/cancel buttons; used for unsaved changes warning on import and new floor plan upload)
- [x] T043 [US5] Integrate export/import into App.tsx: add ExportProjectButton and ImportProjectButton to header/toolbar area, wire ConfirmDialog to warn on import when unsaved changes exist, reset undo history on successful import

**Checkpoint**: Full project persistence via file export/import. Stories 1-5 all functional.

---

## Phase 8: User Story 6 — Export Annotated Image (Priority: P6)

**Goal**: User can export a PNG/JPG image of the floor plan with all elements, blocks, and a legend mapping icons to Spanish names.

**Independent Test**: Place elements and blocks, export image, open in image viewer → floor plan visible with all elements, blocks in correct positions, legend in corner with all six element type icons and names.

### Implementation for User Story 6

- [x] T044 [US6] Implement image export in src/services/imageExportService.ts: render Konva stage to image (stage.toDataURL), add legend overlay with all six element type icons and Spanish names positioned in a corner
- [x] T045 [US6] Implement legend rendering logic in src/services/imageExportService.ts: create temporary Konva layer with legend box (background, icon + text rows for each ElementType), composite onto exported image
- [x] T046 [US6] Create ExportImageButton component in src/components/Export/ExportImageButton.tsx (calls imageExportService.export, "Exportar imagen" label, triggers PNG download)
- [x] T047 [US6] Integrate ExportImageButton into App.tsx header/toolbar area alongside project export/import buttons

**Checkpoint**: All six user stories fully functional. Complete workflow operational.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories.

- [x] T048 [P] Ensure desktop layout works well at 1024px+ viewport in src/App.module.css: sidebar, toolbar, and canvas fill available space proportionally
- [x] T049 [P] Add aria-labels to all interactive elements, icons, toolbar buttons, ensure keyboard navigation works for toolbar and context menu, and verify WCAG AA contrast ratios for all text and interactive elements
- [x] T050 Verify all UI text is in Spanish across every component (button labels, error messages, inventory names, dialog text, toolbar tooltips)
- [x] T051 Run full quickstart.md validation workflow in browser: upload JPG → place all 6 element types → move/delete → create blocks → view inventory → export/import project → export image with legend

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - US1 (P1): Can start after Phase 2
  - US2 (P2): Depends on US1 (needs elements on canvas to edit)
  - US3 (P3): Depends on US2 (needs element movement for block interaction)
  - US4 (P4): Depends on US1 (needs elements in state to count)
  - US5 (P5): Depends on US1 (needs project state to export)
  - US6 (P6): Depends on US1 (needs canvas with elements to export)
- **Polish (Phase 9)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (P1)**: After Phase 2 — no dependencies on other stories
- **US2 (P2)**: After US1 — needs placed elements to select/move/delete
- **US3 (P3)**: After US2 — needs drag-and-drop + undo infrastructure
- **US4 (P4)**: After US1 — reads element state only (can parallel with US2/US3)
- **US5 (P5)**: After US1 — serializes project state (can parallel with US2/US3)
- **US6 (P6)**: After US1 — renders canvas to image (can parallel with US2/US3)

### Recommended Execution Order

```text
Phase 1 → Phase 2 → US1 → US2 → US3 → US4 → US5 → US6 → Polish
                                         │
                                         ├── US4 (can start after US1, parallel with US2/US3)
                                         ├── US5 (can start after US1, parallel with US2/US3)
                                         └── US6 (can start after US1, parallel with US2/US3)
```

### Within Each User Story

- Models/types before services
- Services before components
- Components before integration
- Integration completes the story
- Story checkpoint before moving to next priority

### Parallel Opportunities

- Phase 1: T003, T004 can run in parallel
- Phase 2: T006, T007, T009 can run in parallel (after T005)
- US1: T010, T011, T012 can run in parallel; T016 parallel with T013-T015
- US5: T040, T041 can run in parallel (after T038, T039)

---

## Parallel Example: User Story 1

```bash
# Launch parallel icon + component creation:
Task: "Create six SVG icon components in src/icons/"
Task: "Create UploadButton in src/components/common/UploadButton.tsx"
Task: "Create ErrorMessage in src/components/common/ErrorMessage.tsx"

# Then sequential canvas work:
Task: "Create FloorPlanImage in src/components/Canvas/FloorPlanImage.tsx"
Task: "Create useCanvasInteraction hook"
Task: "Create FloorPlanCanvas with zoom/pan"

# Parallel toolbar:
Task: "Create Toolbar + ToolButton in src/components/Toolbar/"

# Then sequential integration:
Task: "Create ElementNode rendering"
Task: "Implement placement logic"
Task: "Integrate into App.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test upload + zoom/pan + place all 6 types in browser
5. Deploy/demo if ready — this alone is a usable tool

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. US1 → Upload + place elements → Test → **MVP!**
3. US2 → Edit/move/delete + undo → Test → Better editing
4. US3 → Blocks → Test → Real-world electrical grouping
5. US4 → Inventory → Test → Material estimation
6. US5 → Export/import → Test → Persistence across sessions
7. US6 → Export image → Test → Shareable deliverable for electricians
8. Polish → Responsive + accessible + final validation

### Parallel Team Strategy

With multiple developers after Phase 2:

1. Developer A: US1 (blocking)
2. After US1 complete:
   - Developer A: US2 → US3 (sequential, need editing for blocks)
   - Developer B: US4 (reads state only)
   - Developer C: US5 (serializes state)
   - Developer D: US6 (renders canvas)

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable at its checkpoint
- No unit tests — all validation through manual browser testing per constitution
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
