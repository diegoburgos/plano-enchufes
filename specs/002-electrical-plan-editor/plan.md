# Implementation Plan: Electrical Plan Editor

**Branch**: `002-electrical-plan-editor` | **Date**: 2026-04-14 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/002-electrical-plan-editor/spec.md`

## Summary

A client-side web application for annotating home floor plans with
electrical installation elements. Users upload a JPG floor plan,
place six types of electrical elements (enchufes, interruptores,
interruptores conmutados, interruptores para persianas, tomas de
ethernet, tomas de televisión) on an interactive canvas, group
them into blocks of up to 4, view an inventory, and export the
project (with embedded image) or an annotated image with legend.
Built with React + Konva.js, fully client-side with no server.

## Technical Context

**Language/Version**: TypeScript 5.x
**Primary Dependencies**: React 19, Vite 6, Konva.js + react-konva, JSZip
**Storage**: N/A (client-side only, file-based export/import)
**Testing**: Manual browser testing only (per constitution)
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge - latest 2 versions), desktop only (1024px+ viewport)
**Project Type**: Single-page web application (frontend only)
**Performance Goals**: Smooth interaction with 50+ elements, <30s to first element placement
**Constraints**: Offline-capable after initial load, JPG images up to 20 MB, no server dependency
**Scale/Scope**: Single user, single project at a time, personal-use tool

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. User-First Design | PASS | All features designed from user stories with clear acceptance scenarios. Toolbar, drag-and-drop, context menus, and inventory panel prioritize usability. |
| II. Simplicity & YAGNI | PASS | Minimal dependencies (React, Konva, JSZip). useReducer over external state libraries. CSS Modules over Tailwind. No server, no auth, no database. |
| III. Browser-Validated | PASS | All user stories have browser-testable acceptance criteria. No unit tests in the workflow. quickstart.md includes manual verification steps. |
| IV. Accessible & Desktop-First | PASS | Desktop layout (1024px+). Keyboard shortcuts (Ctrl+Z/Y, Delete, Escape). SVG icons with aria labels. Context menus keyboard-accessible. WCAG AA contrast. |
| V. Clean Separation | PASS | Models (types) separate from services (business logic) separate from components (UI). Canvas rendering isolated from state management via Context. Export/import logic in dedicated services. |
| Tech Standards | PASS | Stack documented here. ESLint + Prettier for formatting. No secrets. Dependencies pinned via package-lock.json. |

**Post-Phase 1 re-check**: All gates still pass. No violations.

## Project Structure

### Documentation (this feature)

```text
specs/002-electrical-plan-editor/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   ├── project-file-format.md  # .enchufes ZIP schema
│   └── ui-interactions.md      # Interaction patterns
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── Canvas/
│   │   ├── FloorPlanCanvas.tsx      # Main Konva Stage + layers
│   │   ├── FloorPlanImage.tsx       # Background image layer
│   │   ├── ElementNode.tsx          # Single element rendering
│   │   ├── BlockNode.tsx            # Block grid rendering (1x2/2x2)
│   │   └── ContextMenu.tsx          # Right-click menu for blocks
│   ├── Toolbar/
│   │   ├── Toolbar.tsx              # Element type selector
│   │   └── ToolButton.tsx           # Individual tool button
│   ├── Inventory/
│   │   └── InventoryPanel.tsx       # Element count summary
│   ├── Export/
│   │   ├── ExportProjectButton.tsx  # Export .enchufes
│   │   ├── ImportProjectButton.tsx  # Import .enchufes
│   │   └── ExportImageButton.tsx    # Export annotated PNG/JPG
│   └── common/
│       ├── UploadButton.tsx         # JPG file upload
│       ├── ConfirmDialog.tsx        # Unsaved changes warning
│       └── ErrorMessage.tsx         # Error display
├── models/
│   └── types.ts                     # ElementType, Element, Block, Project
├── services/
│   ├── projectService.ts            # Export/import .enchufes (JSZip)
│   ├── imageExportService.ts        # Canvas-to-image with legend
│   ├── blockService.ts              # Proximity detection, grouping logic
│   └── undoRedoService.ts           # Command pattern action stack
├── hooks/
│   ├── useProject.ts                # Project state hook (useReducer)
│   ├── useUndoRedo.ts               # Undo/redo hook
│   ├── useCanvasInteraction.ts      # Zoom, pan, click handling
│   └── useBeforeUnload.ts           # Unsaved changes warning
├── context/
│   └── ProjectContext.tsx            # React Context provider
├── icons/
│   ├── EnchufeIcon.tsx
│   ├── InterruptorIcon.tsx
│   ├── InterruptorConmutadoIcon.tsx
│   ├── InterruptorPersianasIcon.tsx
│   ├── TomaEthernetIcon.tsx
│   └── TomaTelevisionIcon.tsx
├── App.tsx
├── App.module.css
├── main.tsx
└── index.css

public/
└── index.html

package.json
tsconfig.json
vite.config.ts
.eslintrc.json
.prettierrc
```

**Structure Decision**: Single-project frontend-only structure.
No backend directory since the application is fully client-side.
Components organized by feature area (Canvas, Toolbar, Inventory,
Export). Business logic isolated in services/. Types centralized
in models/. React Context for state, hooks for reusable behavior.

## Complexity Tracking

No constitution violations to justify. All choices align with
simplicity and YAGNI principles.
