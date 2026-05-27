# Feature Specification: Electrical Plan Editor

**Feature Branch**: `002-electrical-plan-editor`
**Created**: 2026-04-14
**Status**: Draft
**Input**: User description: "Aplicación web para editar planos eléctricos: subir imagen JPG de un plano, añadir/modificar/mover/borrar elementos eléctricos (enchufes, interruptores, interruptores conmutados, interruptores para persianas, tomas de ethernet, tomas de televisión), agrupar elementos en bloques de hasta 4, obtener inventario por tipo, exportar imagen anotada, exportar/importar proyecto con imagen embebida."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Upload Floor Plan and Place Elements (Priority: P1)

A user opens the application and uploads a JPG image of their home
floor plan. The image displays on an interactive canvas with zoom
and pan controls. The user then selects an element type from a
toolbar (one of six types: enchufe, interruptor, interruptor
conmutado, interruptor para persianas, toma de ethernet, toma de
televisión) and clicks on the floor plan to place it. Each element
type displays with its own distinct icon.

**Why this priority**: This is the foundational capability. Without
uploading a plan and placing elements, no other feature has meaning.

**Independent Test**: Upload a JPG floor plan, verify it displays
on the canvas with zoom/pan working. Select each of the six element
types and place one of each on the plan. Verify each appears with
a distinct, recognizable icon at the clicked location.

**Acceptance Scenarios**:

1. **Given** the user is on the home page, **When** they upload a
   valid JPG image, **Then** the floor plan displays on an
   interactive canvas filling the available viewport.
2. **Given** a floor plan is displayed, **When** the user uses
   scroll/pinch to zoom and click-drag to pan, **Then** the canvas
   responds smoothly allowing navigation across the entire plan.
3. **Given** a floor plan is loaded, **When** the user selects
   "Enchufe" from the toolbar and clicks on the plan, **Then** an
   enchufe icon appears at the clicked position.
4. **Given** a floor plan is loaded, **When** the user selects
   "Interruptor" from the toolbar and clicks on the plan, **Then**
   an interruptor icon appears at the clicked position.
5. **Given** a floor plan is loaded, **When** the user selects
   "Interruptor conmutado" from the toolbar and clicks, **Then**
   an interruptor conmutado icon appears at the clicked position.
6. **Given** a floor plan is loaded, **When** the user selects
   "Interruptor para persianas" from the toolbar and clicks,
   **Then** an interruptor para persianas icon appears at the
   clicked position.
7. **Given** a floor plan is loaded, **When** the user selects
   "Toma de ethernet" from the toolbar and clicks, **Then** a
   toma de ethernet icon appears at the clicked position.
8. **Given** a floor plan is loaded, **When** the user selects
   "Toma de televisión" from the toolbar and clicks, **Then** a
   toma de televisión icon appears at the clicked position.
9. **Given** a floor plan is loaded, **When** no element type is
   selected and the user clicks on the plan, **Then** nothing is
   placed and the cursor behaves as a pan/navigation tool.
10. **Given** the user is on the home page, **When** they attempt
    to upload a non-JPG file, **Then** a clear error message
    indicates only JPG format is accepted.

---

### User Story 2 - Edit, Move, and Delete Elements (Priority: P2)

The user can select a previously placed element to move it to a
new position on the plan or delete it entirely. This allows
iterating on the layout without starting from scratch.

**Why this priority**: Full CRUD on elements is essential for a
usable tool. Placement without correction would make the tool
frustrating to use.

**Independent Test**: Place several elements on a floor plan, then
drag one to a new position, delete another, and verify the changes
are reflected on the canvas.

**Acceptance Scenarios**:

1. **Given** elements are placed on the plan, **When** the user
   clicks on an element, **Then** the element is visually
   highlighted as selected.
2. **Given** an element is selected, **When** the user drags it
   to a new position, **Then** the element moves to the new
   location and stays there.
3. **Given** an element is selected, **When** the user presses
   the delete key or clicks a delete button, **Then** the element
   is removed from the plan.
4. **Given** an element is selected, **When** the user clicks on
   empty space on the plan, **Then** the element is deselected.
5. **Given** the user has just placed, moved, or deleted an
   element, **When** they press Ctrl+Z, **Then** the last action
   is undone (element returns to previous state).
6. **Given** the user has undone an action, **When** they press
   Ctrl+Y, **Then** the undone action is reapplied.

---

### User Story 3 - Group Elements into Blocks (Priority: P3)

When the user places an element on top of or very near another
existing element, the system automatically groups them into a
block. A block visually represents multiple elements installed
together (e.g., an outlet and a switch on the same wall plate).
Blocks have a maximum capacity of 4 elements.

**Why this priority**: Grouping into blocks reflects real-world
electrical installations where multiple elements share a single
wall plate. It depends on placement (P1) and editing (P2) being
functional first.

**Independent Test**: Place two elements near each other and verify
they form a block. Add a third and fourth element to the same
block. Attempt to add a fifth and verify it is rejected. Remove
an element from a block and verify the block adjusts.

**Acceptance Scenarios**:

1. **Given** an element is already placed, **When** the user
   places another element on top of it or within close proximity,
   **Then** the two elements are grouped into a single block
   displayed as a 1x2 grid showing both icons side by side.
2. **Given** a block contains 3 elements, **When** the user places
   a fourth element near the block, **Then** the element is added
   to the block (reaching the maximum of 4).
3. **Given** a block already contains 4 elements, **When** the
   user places a fifth element near the block, **Then** the new
   element is placed as an independent element nearby and is NOT
   added to the full block.
4. **Given** a block contains multiple elements, **When** the user
   clicks on the block, **Then** the entire block is selected and
   can be dragged as a unit.
5. **Given** a block is displayed, **When** the user right-clicks
   on it, **Then** a context menu appears listing the individual
   elements in the block, allowing the user to select one.
6. **Given** an individual element within a block is selected via
   the context menu, **When** the user drags it away from the
   block, **Then** the element is detached from the block and
   becomes independent.
7. **Given** a block contains 2 elements, **When** the user removes
   one element, **Then** the remaining element becomes a standalone
   element (no longer displayed as a block).

---

### User Story 4 - Element Inventory (Priority: P4)

The user can view an inventory panel that shows a summary count of
each element type currently placed on the plan. This helps estimate
materials needed for the electrical installation.

**Why this priority**: The inventory provides planning value but
depends on elements being placed first. The user can count manually
without it, so it enhances rather than enables the core workflow.

**Independent Test**: Place several elements of different types on
the plan. Open the inventory panel and verify the count for each
type matches what was placed. Add and remove elements and verify
the counts update in real time.

**Acceptance Scenarios**:

1. **Given** elements are placed on the plan, **When** the user
   opens the inventory panel, **Then** a list shows each element
   type with its count (e.g., "Enchufes: 5, Interruptores: 3").
2. **Given** the inventory panel is open, **When** the user places
   a new element, **Then** the count for that type increments
   immediately.
3. **Given** the inventory panel is open, **When** the user deletes
   an element, **Then** the count for that type decrements
   immediately.
4. **Given** no elements are placed, **When** the user opens the
   inventory panel, **Then** all counts show 0.
5. **Given** elements exist in blocks, **When** the user views the
   inventory, **Then** each element in a block is counted
   individually by its type (a block of 3 counts as 3 separate
   elements in the inventory).

---

### User Story 5 - Export and Import Project (Priority: P5)

The user can export the entire project (floor plan image + all
element data including positions, types, and block groupings) as a
single file. This file can later be imported to restore the full
project state, allowing the user to continue editing exactly where
they left off. The floor plan image MUST be embedded inside the
exported file.

**Why this priority**: Persistence is critical for real-world use
but the user can still use the tool in a single session without it.
Export/import is the mechanism for saving work across sessions.

**Independent Test**: Place elements on a floor plan, export the
project. Close the application, reopen it, import the project
file. Verify the floor plan image loads and all elements appear
in their original positions with correct types and block groupings.
Modify an element and re-export.

**Acceptance Scenarios**:

1. **Given** a floor plan with placed elements, **When** the user
   clicks "Exportar proyecto" (Export project), **Then** a single
   file is downloaded containing the floor plan image and all
   element data.
2. **Given** the user has a previously exported project file,
   **When** they click "Importar proyecto" (Import project) and
   select the file, **Then** the floor plan image displays on
   the canvas with all elements in their saved positions.
3. **Given** an imported project is loaded, **When** the user
   modifies, adds, or removes elements, **Then** the changes
   can be made and a new export reflects the updated state.
4. **Given** an imported project is loaded, **When** the user
   views the inventory, **Then** the counts match the imported
   element data exactly.
5. **Given** a project with block groupings, **When** the project
   is exported and re-imported, **Then** all block groupings are
   preserved (elements that were grouped remain grouped).

---

### User Story 6 - Export Annotated Image (Priority: P6)

The user can export a standalone image (PNG or JPG) of the floor
plan with all placed elements and block groupings rendered on top.
This image is suitable for sharing with an electrician or
contractor who does not need to use the application.

**Why this priority**: Image export is the final deliverable of the
workflow. It depends on all visual features (placement, blocks,
icons) being complete to produce a useful output.

**Independent Test**: Place several elements and blocks on a floor
plan. Export the annotated image. Open the exported image in an
image viewer and verify the floor plan is visible with all elements
and block groupings rendered clearly.

**Acceptance Scenarios**:

1. **Given** a floor plan with placed elements and blocks, **When**
   the user clicks "Exportar imagen" (Export image), **Then** an
   image file is downloaded showing the floor plan with all
   elements overlaid.
2. **Given** the exported image, **When** viewed in any standard
   image viewer, **Then** each element type is identifiable by
   its distinct icon.
3. **Given** elements grouped in blocks, **When** the image is
   exported, **Then** the block groupings are visually represented
   in the exported image, matching the on-screen layout.
4. **Given** a floor plan with placed elements, **When** the image
   is exported, **Then** the image includes a legend in a corner
   showing each element type icon next to its Spanish name.

---

### Edge Cases

- What happens when the user uploads a very large JPG (>20 MB)?
  The system MUST reject it with a clear message about the size
  limit.
- What happens when the user places an element outside the floor
  plan image bounds? The system MUST constrain placement to within
  the image area.
- What happens when the browser tab is closed with unsaved changes?
  The system MUST warn the user about unsaved changes before
  closing.
- What happens when two elements are placed very close but the user
  does NOT want them grouped? The user MUST be able to place an
  element as independent (e.g., by holding a modifier key) to
  prevent automatic grouping.
- What happens when the user imports a corrupted or invalid project
  file? The system MUST display an error message and not alter
  the current workspace.
- What happens when the user imports a project while another
  project has unsaved changes? The system MUST warn that current
  changes will be lost and require confirmation.
- What happens when a block has 4 elements and the user tries to
  drop a 5th element onto it? The element MUST be placed as an
  independent element nearby, not added to the full block.

## Clarifications

### Session 2026-04-14

- Q: How does the user select a block vs an individual element within a block? → A: Single click selects the whole block; right-click opens a context menu to select an individual element within the block.
- Q: How are element icons arranged visually within a block? → A: Compact grid layout (1x2 for 2 elements, 2x2 for 3-4 elements).
- Q: Should the exported annotated image include a legend? → A: Yes, a legend in a corner mapping each icon to its Spanish element name.
- Q: Does the application support undo/redo? → A: Simple undo/redo via Ctrl+Z (undo) and Ctrl+Y (redo) for place, move, delete, and block actions.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST accept floor plan images in JPG format
  only, up to 20 MB in size.
- **FR-002**: System MUST display the uploaded floor plan on an
  interactive canvas with zoom (mouse wheel/pinch) and pan
  (click-drag) capabilities.
- **FR-003**: System MUST provide a toolbar with six element types:
  Enchufe, Interruptor, Interruptor conmutado, Interruptor para
  persianas, Toma de ethernet, and Toma de televisión.
- **FR-004**: Each element type MUST have a unique, visually
  distinct icon that is recognizable at various zoom levels.
- **FR-005**: System MUST allow placing elements by clicking on
  the floor plan when an element type is selected in the toolbar.
- **FR-006**: System MUST allow selecting placed elements by
  clicking on them, with a visual highlight indicating selection.
- **FR-007**: System MUST allow moving selected elements by
  drag-and-drop to a new position on the plan.
- **FR-008**: System MUST allow deleting selected elements via a
  delete key or a visible delete button.
- **FR-009**: System MUST automatically group elements into a
  block when one is placed on top of or within 40px (in floor
  plan coordinates) of another element or existing block, provided
  they belong to the same grouping category. Two categories exist:
  (a) Tomas: Enchufe, Toma de ethernet, Toma de televisión.
  (b) Interruptores: Interruptor, Interruptor conmutado,
  Interruptor para persianas. Elements from different categories
  MUST NOT be grouped into the same block.
- **FR-010**: Blocks MUST have a maximum capacity of 4 elements.
  Attempting to add a 5th element to a full block, or an element
  from an incompatible category, MUST result in the element being
  placed independently nearby.
- **FR-011**: Blocks MUST move as a unit when clicked and dragged.
  Right-clicking a block MUST display a context menu listing its
  individual elements. Selecting an element from the context menu
  MUST allow the user to drag it away to detach it from the block.
- **FR-012**: System MUST allow placing an element near another
  without triggering automatic grouping by holding Alt while
  clicking.
- **FR-013**: System MUST display an inventory panel showing the
  count of each element type currently on the plan.
- **FR-014**: Inventory counts MUST update in real time as elements
  are added, removed, or modified.
- **FR-015**: Each element in a block MUST be counted individually
  by its type in the inventory.
- **FR-016**: System MUST allow exporting the entire project
  (floor plan image + all element data + block groupings) as a
  single downloadable file.
- **FR-017**: The exported project file MUST embed the floor plan
  image within it (not reference an external file).
- **FR-018**: System MUST allow importing a previously exported
  project file, restoring the floor plan image and all element
  positions, types, and block groupings.
- **FR-019**: After importing a project, the user MUST be able to
  continue editing (add, modify, move, delete elements) and
  re-export.
- **FR-020**: System MUST allow exporting an annotated image
  (PNG or JPG) of the floor plan with all elements and block
  groupings rendered on top. The exported image MUST include a
  legend in a corner mapping each element icon to its Spanish
  name.
- **FR-021**: System MUST display all UI text in Spanish.
- **FR-022**: System MUST warn the user before discarding unsaved
  changes (tab close, new import, or new floor plan upload).
- **FR-023**: System MUST support undo (Ctrl+Z) and redo (Ctrl+Y)
  for element placement, movement, deletion, and block grouping/
  ungrouping actions.

### Key Entities

- **Project**: The complete working state. Contains a floor plan
  image and a collection of placed elements (some of which may be
  grouped into blocks). Exportable and importable as a single file.
- **Floor Plan**: The background JPG image uploaded by the user.
  Has dimensions (width, height) and file size. Embedded in the
  project file on export.
- **Electrical Element**: An installation element placed on the
  plan. Has a type (one of six categories), position (x, y
  coordinates relative to the floor plan), and a unique identifier.
  May belong to a block or be standalone. The six types are:
  Enchufe, Interruptor, Interruptor conmutado, Interruptor para
  persianas, Toma de ethernet, Toma de televisión.
- **Block**: A grouping of 2 to 4 elements placed in close
  proximity, representing elements that share a single wall plate
  or installation point. Has a position (derived from its member
  elements). Displayed as a compact grid: 1x2 for 2 elements,
  2x2 for 3 or 4 elements, with each cell showing the element's
  icon. Moves as a unit. Elements can be added or detached.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can upload a floor plan and place their first
  element in under 30 seconds.
- **SC-002**: Users can place, move, and delete 50+ elements on a
  single floor plan without noticeable lag or UI stutter.
- **SC-003**: All six element types are visually distinguishable
  at the default zoom level without needing to hover or click.
- **SC-004**: A project exported and re-imported preserves 100%
  fidelity (all elements in their exact positions, all block
  groupings intact).
- **SC-005**: Exported annotated image is legible and shows all
  elements and blocks at positions matching the on-screen layout.
- **SC-006**: The inventory count matches the actual number of
  placed elements at all times, with zero discrepancies.
- **SC-007**: Users can complete a full workflow (upload plan,
  place 20 elements with blocks, view inventory, export project,
  export image) in under 10 minutes.
- **SC-008**: The application is usable on desktop screen sizes
  (minimum 1024px viewport width).

## Assumptions

- Users have a modern web browser (Chrome, Firefox, Safari, Edge -
  latest two major versions).
- Users have a stable internet connection for initial page load,
  but the application functions offline after loading (no server
  interaction needed for core features).
- Floor plans are single images; multi-floor buildings use separate
  images per floor, each as a separate project.
- Only JPG format is supported for floor plan images as specified
  by the user.
- Authentication is not required; this is a personal-use tool.
- The application targets a single user at a time; collaborative
  editing is out of scope.
- Desktop only; mobile phone and tablet screens are out of scope.
  Minimum supported viewport is 1024px width.
- The proximity threshold for automatic block grouping is a
  sensible default chosen during implementation; exact pixel
  distance is a design-time decision.
- The project export file format is a design-time decision, but
  it MUST be a single file containing embedded image data and
  element metadata.
