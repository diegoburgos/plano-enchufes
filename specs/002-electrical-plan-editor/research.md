# Research: Electrical Plan Editor

**Branch**: `002-electrical-plan-editor`
**Date**: 2026-04-14

## Decision 1: Canvas Library

**Decision**: Konva.js + react-konva

**Rationale**: First-class React integration via declarative
components. Built-in support for every required feature: draggable
objects, object groups, zoom/pan via Stage scale, right-click
context menus via onContextMenu, selection with Transformer, and
image export via stage.toDataURL(). Layered canvas architecture
allows background image on a separate layer from interactive
elements, minimizing redraws. ~280 KB bundle (konva + react-konva).
Actively maintained with ~10k GitHub stars.

**Alternatives considered**:
- **Fabric.js**: Similar feature set but imperative API fights
  React's declarative model. No official React bindings. Larger
  bundle (~400 KB). v6 migration has been turbulent.
- **Plain HTML5 Canvas**: No object model, hit-testing, drag state,
  or selection. Would require building a custom engine from scratch.
  Not viable for the scope of this project.

## Decision 2: Project File Format

**Decision**: ZIP file using JSZip library, with `.enchufes`
custom extension.

**Rationale**: A ZIP file avoids the ~33% size overhead of
base64-encoding a JPG inside JSON (a 20 MB image would become
~27 MB). JSZip is a small (~100 KB), well-documented, browser-
compatible library. ZIP is a standard format users can inspect
with OS tools. The project file contains `project.json` (metadata,
elements, blocks) and `floorplan.jpg` (original image).

**Alternatives considered**:
- **JSON with base64**: Simpler but 33% file size penalty on large
  images is unacceptable for a tool handling 20 MB floor plans.
- **Custom binary format**: Minimal size but high implementation
  and maintenance complexity. No benefit over ZIP for this use case.

## Decision 3: Frontend Framework & Build Tool

**Decision**: React 19 + TypeScript 5.x + Vite 6

**Rationale**: React is the natural choice given react-konva.
TypeScript provides type safety for the data model (elements,
blocks, project state). Vite offers fast HMR and minimal
configuration. All are well-supported and actively maintained.

**Alternatives considered**:
- **Vue/Svelte**: Would require building custom Konva bindings
  since react-konva is the mature integration.
- **Create React App**: Deprecated in favor of Vite.
- **Next.js**: Server-side rendering adds unnecessary complexity
  for a client-side-only tool.

## Decision 4: State Management

**Decision**: React Context + useReducer

**Rationale**: The application has a single concern (project
editing) with a well-defined state shape. useReducer handles
complex state transitions (place, move, delete, group, ungroup)
naturally and integrates with undo/redo via action history.
No external dependencies needed. Aligns with constitution
principle II (Simplicity & YAGNI).

**Alternatives considered**:
- **Zustand**: Lightweight but adds a dependency for what
  useReducer handles natively.
- **Redux Toolkit**: Overkill for a single-concern client app.
- **Jotai/Recoil**: Atomic state model not well-suited to the
  interconnected project state (elements reference blocks).

## Decision 5: Styling Approach

**Decision**: CSS Modules

**Rationale**: Built into Vite with zero additional configuration.
Provides scoped class names without global conflicts. No external
dependencies. Aligns with constitution principle II (prefer built-in
platform APIs over third-party libraries).

**Alternatives considered**:
- **Tailwind CSS**: Adds a dependency and build step. Utility
  classes are verbose for canvas-heavy apps where most styling
  is done via Konva props, not CSS.
- **styled-components**: Runtime CSS-in-JS adds bundle weight
  and complexity for minimal benefit.

## Decision 6: Undo/Redo Implementation

**Decision**: Command pattern with action history stack

**Rationale**: Each user action (place, move, delete, group,
ungroup, label edit) is recorded as a command with forward and
inverse data. A history array + pointer index supports both
Ctrl+Z/Ctrl+Y navigation and discarding future actions on new
input. Integrates naturally with useReducer.

**Alternatives considered**:
- **Full state snapshots**: Simple but memory-intensive with
  large images in state. 50+ element plans would create large
  snapshot chains.
- **Immer patches**: Adds a dependency; command pattern is
  simpler for the well-defined set of actions.

## Decision 7: Block Proximity Threshold

**Decision**: 40px in floor plan coordinates (independent of zoom)

**Rationale**: At typical floor plan resolutions, 40px represents
roughly one icon width. This ensures elements placed "on top of or
very near" each other trigger grouping, while elements placed
a visible distance apart remain independent. Using floor plan
coordinates (not screen pixels) makes behavior consistent across
zoom levels.

## Decision 8: Element Icons

**Decision**: Inline SVG components using standard Spanish
electrical schematic symbols

**Rationale**: SVG scales cleanly at all zoom levels (constitution
principle IV). Inline components allow color/size customization
via props. No external icon library dependency. Standard electrical
symbols are recognizable to electricians.

**Icon assignments**:
- Enchufe: Circle with two vertical lines (standard outlet symbol)
- Interruptor: Circle with angled line (switch symbol)
- Interruptor conmutado: Circle with two angled lines (two-way
  switch)
- Interruptor para persianas: Circle with up/down arrows (blind
  switch)
- Toma de ethernet: Rectangle with "RJ45" grid pattern (data
  outlet)
- Toma de televisión: Circle with antenna/coax symbol (TV outlet)
