# Feature Specification: Floor Plan Electrical Element Editor

**Feature Branch**: `001-floor-plan-editor`
**Created**: 2026-04-14
**Status**: Draft
**Input**: User description: "Quiero crear una aplicación web que coge como input un plano de una vivienda como una imagen y me permite añadir elementos para la instalación de los enchufes, interruptores, tomas de electricidad, tomas de internet y de televisión."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Upload and View Floor Plan (Priority: P1)

A user opens the application and uploads an image of their home
floor plan (JPG, PNG, or PDF). The image is displayed on an
interactive canvas where the user can zoom in/out and pan to
navigate the plan. This is the foundational step before any
elements can be placed.

**Why this priority**: Without the ability to load and navigate a
floor plan, no other feature can function. This is the core
prerequisite for the entire application.

**Independent Test**: Upload a floor plan image, verify it displays
correctly on the canvas, zoom in/out and pan across the image.

**Acceptance Scenarios**:

1. **Given** the user is on the home page, **When** they upload a
   valid image file (JPG, PNG, or PDF), **Then** the floor plan
   displays on an interactive canvas filling the available viewport.
2. **Given** a floor plan is displayed, **When** the user uses
   scroll/pinch to zoom and click-drag to pan, **Then** the canvas
   responds smoothly allowing navigation across the entire plan.
3. **Given** the user is on the home page, **When** they upload an
   unsupported file type, **Then** a clear error message indicates
   which formats are accepted.

---

### User Story 2 - Place Electrical Elements on the Plan (Priority: P2)

With a floor plan loaded, the user selects an element type from a
toolbar (outlet, switch, power point, internet outlet, or TV
outlet) and clicks on the floor plan to place it at that location.
Each element type has a distinct visual icon so elements are easy
to identify at a glance.

**Why this priority**: Placing elements is the primary purpose of
the application. Once the floor plan is visible, this is the next
essential capability to deliver user value.

**Independent Test**: Load a floor plan, select each of the five
element types one by one, place them on the canvas, and verify
each appears with the correct icon at the clicked location.

**Acceptance Scenarios**:

1. **Given** a floor plan is loaded, **When** the user selects
   "Enchufe" from the toolbar and clicks on the plan, **Then** an
   outlet icon appears at the clicked position.
2. **Given** a floor plan is loaded, **When** the user selects
   "Interruptor" from the toolbar and clicks on the plan, **Then**
   a switch icon appears at the clicked position.
3. **Given** a floor plan is loaded, **When** the user selects
   "Toma de electricidad" from the toolbar and clicks, **Then** a
   power point icon appears at the clicked position.
4. **Given** a floor plan is loaded, **When** the user selects
   "Toma de internet" from the toolbar and clicks, **Then** an
   internet outlet icon appears at the clicked position.
5. **Given** a floor plan is loaded, **When** the user selects
   "Toma de televisión" from the toolbar and clicks, **Then** a
   TV outlet icon appears at the clicked position.
6. **Given** a floor plan is loaded, **When** no element type is
   selected and the user clicks on the plan, **Then** nothing is
   placed and the cursor behaves as a pan/navigation tool.

---

### User Story 3 - Edit and Remove Placed Elements (Priority: P3)

The user can select a previously placed element to move it to a
different position or delete it. This allows correcting mistakes
and iterating on the layout without starting over.

**Why this priority**: Editing and removing elements is essential
for a usable tool, but it builds on the placement functionality
(P2). Users can still get value from P1+P2 alone by being careful
with placement.

**Independent Test**: Place several elements on a floor plan, then
drag one to a new position and delete another. Verify the moved
element stays in its new position and the deleted element is gone.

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
5. **Given** an element is selected, **When** the user double-clicks
   or uses an edit action, **Then** a text input appears allowing
   the user to add or edit a short label for that element.

---

### User Story 4 - Save and Export the Annotated Plan (Priority: P4)

The user can save the current state of their annotated floor plan
so they can return to it later, and export the result as an image
file to share with an electrician or contractor.

**Why this priority**: Saving and exporting complete the workflow,
but the tool provides immediate value even without persistence
(users can screenshot). This is important but not blocking for
an initial usable version.

**Independent Test**: Load a floor plan, place several elements,
save the project, reload the page, verify the project can be
reopened with all elements in their correct positions. Export as
image and verify the output contains the floor plan with all
elements.

**Acceptance Scenarios**:

1. **Given** a floor plan with placed elements, **When** the user
   clicks "Guardar" (Save), **Then** the project state is
   persisted locally in the browser.
2. **Given** a previously saved project exists, **When** the user
   opens the application, **Then** they can load the saved project
   and see all elements in their original positions.
3. **Given** a floor plan with placed elements, **When** the user
   clicks "Exportar" (Export), **Then** a PNG image is downloaded
   containing the floor plan with all placed elements visible.

---

### User Story 5 - Action History Panel (Priority: P5)

The application displays a visible history panel listing every
action the user has taken (place, move, delete, label edit). Each
entry shows a human-readable description (e.g., "Enchufe colocado",
"Interruptor movido", "Toma de internet eliminada"). The user can
click on any step to revert the project to that point in time.
Standard Ctrl+Z / Ctrl+Y keyboard shortcuts also navigate the
history backward and forward.

**Why this priority**: A history panel adds significant usability
but depends on all editing actions (P2, P3) being implemented
first. The core workflow is functional without it.

**Independent Test**: Place several elements, move one, delete
another, edit a label. Verify the history panel shows all actions.
Click on an earlier step and verify the plan reverts to that state.
Press Ctrl+Z and Ctrl+Y to navigate forward and backward.

**Acceptance Scenarios**:

1. **Given** the user has performed several actions, **When** they
   view the history panel, **Then** each action is listed with a
   descriptive name in chronological order.
2. **Given** the history panel shows multiple steps, **When** the
   user clicks on a previous step, **Then** the plan reverts to
   the state at that point and subsequent steps are grayed out.
3. **Given** the user has reverted to a previous step, **When**
   they perform a new action, **Then** the grayed-out future
   steps are discarded and the new action becomes the latest step.
4. **Given** the user has performed actions, **When** they press
   Ctrl+Z, **Then** the most recent action is undone and the
   history panel highlights the previous step.
5. **Given** the user has undone an action, **When** they press
   Ctrl+Y, **Then** the undone action is reapplied and the
   history panel highlights the restored step.

---

### Edge Cases

- What happens when the user uploads a very large image (>20 MB)?
  The system MUST reject it with a clear message about size limits.
- What happens when the user places an element outside the visible
  floor plan area? The system MUST constrain placement to within
  the floor plan image bounds.
- What happens when the browser tab is closed without saving? The
  system MUST warn the user about unsaved changes before closing.
- What happens when two elements are placed at the same location?
  Both elements MUST remain visible, slightly offset so both icons
  are distinguishable.
- What happens when the user uploads a new floor plan while
  elements exist on the current one? The system MUST warn that
  existing elements will be cleared and require confirmation.

## Clarifications

### Session 2026-04-14

- Q: Does the application support multiple saved projects or only one at a time? → A: Single project only (one floor plan at a time, save overwrites previous state).
- Q: Can users attach labels or notes to individual placed elements? → A: Optional short label per element, displayed next to the icon on the plan.
- Q: Does the application support undo/redo? → A: Full action history panel with named steps (place, move, delete, label edit). Users can click any step to revert to that state.
- Q: How should the system handle multi-page PDFs? → A: Always use the first page only, ignore additional pages.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST accept floor plan images in JPG, PNG,
  and PDF formats up to 20 MB in size. For multi-page PDFs, the
  system MUST use only the first page.
- **FR-002**: System MUST display the uploaded floor plan on an
  interactive canvas with zoom (mouse wheel/pinch) and pan
  (click-drag) capabilities.
- **FR-003**: System MUST provide a toolbar with five element
  types: Enchufe, Interruptor, Toma de electricidad, Toma de
  internet, and Toma de televisión.
- **FR-004**: System MUST allow placing elements by clicking on
  the floor plan when an element type is selected in the toolbar.
- **FR-005**: Each element type MUST be visually distinct using
  unique icons that are recognizable at various zoom levels.
- **FR-006**: System MUST allow selecting placed elements by
  clicking on them.
- **FR-007**: System MUST allow moving selected elements by
  drag-and-drop to a new position on the plan.
- **FR-008**: System MUST allow deleting selected elements via a
  delete key or a visible delete button.
- **FR-008b**: System MUST allow adding or editing an optional
  short text label on any placed element. The label MUST be
  displayed next to the element icon on the canvas and included
  in the exported image.
- **FR-009**: System MUST persist a single project state (floor
  plan and element positions) in the browser's local storage.
  Saving overwrites the previous state. Only one project exists
  at a time.
- **FR-010**: System MUST allow exporting the annotated floor plan
  as a PNG image.
- **FR-011**: System MUST display all UI text in Spanish.
- **FR-012**: System MUST warn the user before discarding unsaved
  changes (tab close or new floor plan upload).
- **FR-013**: System MUST maintain a full action history of all
  user actions (place, move, delete, label edit) during a session.
- **FR-014**: System MUST display an action history panel listing
  each action with a human-readable description in Spanish.
- **FR-015**: System MUST allow the user to click any history step
  to revert the plan to that point in time. Subsequent steps MUST
  be grayed out and discarded if a new action is performed.
- **FR-016**: System MUST support Ctrl+Z (undo) and Ctrl+Y (redo)
  keyboard shortcuts to navigate the action history.

### Key Entities

- **Project**: Represents the single active annotated floor plan
  session. Contains the floor plan image reference and the
  collection of placed elements. Has a last-modified timestamp.
  Only one project exists at a time; saving overwrites previous
  state.
- **Floor Plan**: The background image uploaded by the user.
  Has dimensions (width, height), file format, and file size.
- **Electrical Element**: An installation element placed on the
  plan. Has a type (one of five categories), position (x, y
  coordinates relative to the floor plan), a unique identifier,
  and an optional short text label (displayed next to the icon).
  The five types are: Enchufe, Interruptor, Toma de electricidad,
  Toma de internet, Toma de televisión.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can upload a floor plan and place their first
  element in under 30 seconds.
- **SC-002**: Users can place, move, and delete 20+ elements on a
  single floor plan without noticeable lag or UI stutter.
- **SC-003**: All five element types are visually distinguishable
  at the default zoom level without needing to hover or click.
- **SC-004**: A saved project can be reopened with 100% fidelity
  (all elements in their exact saved positions).
- **SC-005**: Exported PNG image is legible and contains all
  placed elements at positions matching the on-screen layout.
- **SC-006**: The application is usable on both desktop and tablet
  screen sizes.

## Assumptions

- Users have a modern web browser (Chrome, Firefox, Safari, Edge -
  latest two major versions).
- Users have a stable internet connection for initial page load,
  but the application functions offline after loading (no server
  interaction needed for core features).
- Floor plans are single-page images; multi-floor buildings use
  separate images per floor. Multi-page PDFs are accepted but only
  the first page is used.
- Authentication is not required; this is a personal-use tool
  with local-only storage.
- The application targets a single user at a time; collaborative
  editing is out of scope.
- Mobile phone screens are out of scope for v1; minimum supported
  viewport is tablet-sized (768px width).
