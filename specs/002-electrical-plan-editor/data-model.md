# Data Model: Electrical Plan Editor

**Branch**: `002-electrical-plan-editor`
**Date**: 2026-04-14

## Entity Diagram

```text
Project (1) ──────── (1) FloorPlan
    │
    ├── (0..*) ElectricalElement
    │              │
    │              └── (0..1) ──── Block (1) ── (2..4) ElectricalElement
    │
    └── (0..*) Block
```

## Entities

### ElementType (Enum)

Canonical names used throughout the application.

| Value                    | Display Name (Spanish)      | Icon Description                    |
|--------------------------|-----------------------------|-------------------------------------|
| `enchufe`                | Enchufe                     | Circle with two vertical lines      |
| `interruptor`            | Interruptor                 | Circle with angled line             |
| `interruptor_conmutado`  | Interruptor conmutado       | Circle with two angled lines        |
| `interruptor_persianas`  | Interruptor para persianas  | Circle with up/down arrows          |
| `toma_ethernet`          | Toma de ethernet            | Rectangle with RJ45 grid pattern    |
| `toma_television`        | Toma de televisión          | Circle with antenna/coax symbol     |

### ElectricalElement

An installation element placed on the floor plan.

| Field   | Type        | Required | Description                                        |
|---------|-------------|----------|----------------------------------------------------|
| id      | string      | yes      | Unique identifier (UUID v4)                        |
| type    | ElementType | yes      | One of six element types                           |
| x       | number      | yes      | X position in floor plan coordinates               |
| y       | number      | yes      | Y position in floor plan coordinates               |
| blockId | string/null | yes      | ID of parent Block, or null if standalone           |

**Validation rules**:
- `x` and `y` MUST be within floor plan image bounds
  (0 <= x <= floorPlan.width, 0 <= y <= floorPlan.height)
- `id` MUST be unique across all elements in the project
- If `blockId` is non-null, the referenced Block MUST exist
  and contain this element's id in its `elementIds`

### Block

A grouping of 2-4 elements sharing a wall plate.

| Field      | Type     | Required | Description                                |
|------------|----------|----------|--------------------------------------------|
| id         | string   | yes      | Unique identifier (UUID v4)                |
| elementIds | string[] | yes      | IDs of member elements (2-4 items)         |
| x          | number   | yes      | Block center X in floor plan coordinates   |
| y          | number   | yes      | Block center Y in floor plan coordinates   |

**Validation rules**:
- `elementIds` MUST contain between 2 and 4 entries (inclusive)
- Each element in `elementIds` MUST exist and have `blockId`
  pointing back to this Block
- `x` and `y` are derived as the centroid of member elements
  but stored explicitly for rendering
- `id` MUST be unique across all blocks in the project

**Visual layout**:
- 2 elements: 1x2 grid (side by side)
- 3 elements: 2x2 grid with one cell empty
- 4 elements: 2x2 grid (all cells filled)

### FloorPlan

The background image uploaded by the user.

| Field    | Type   | Required | Description                        |
|----------|--------|----------|------------------------------------|
| width    | number | yes      | Image width in pixels              |
| height   | number | yes      | Image height in pixels             |
| fileSize | number | yes      | File size in bytes (max 20 MB)     |
| dataUrl  | string | yes      | In-memory data URL or object URL   |

**Validation rules**:
- Format MUST be JPG (MIME type `image/jpeg`)
- `fileSize` MUST NOT exceed 20,971,520 bytes (20 MB)

### Project

The complete application state.

| Field        | Type                | Required | Description                       |
|--------------|---------------------|----------|-----------------------------------|
| floorPlan    | FloorPlan           | yes      | The background floor plan image   |
| elements     | ElectricalElement[] | yes      | All placed elements               |
| blocks       | Block[]             | yes      | All element groupings             |
| lastModified | string              | yes      | ISO 8601 timestamp of last change |

**Validation rules**:
- Every element with a non-null `blockId` MUST reference an
  existing Block
- Every Block's `elementIds` MUST reference existing elements
- No circular or orphaned references

## State Transitions

### Element Lifecycle

```text
[Not Placed] ──place──> [Standalone] ──group──> [In Block]
                             ^                      │
                             │                      │
                             └──────detach──────────┘
                             │                      │
                             ├──move──> [Standalone] │
                             │                      ├──move block──> [In Block]
                             └──delete──> [Removed]  └──delete──────> [Removed]
```

### Block Lifecycle

```text
[Does Not Exist] ──auto-group (2 elements)──> [Active: 2-4 elements]
                                                    │
                                ┌───────────────────┤
                                │                   │
                          add element          remove/detach element
                          (if < 4)             (if > 2: shrink)
                                │              (if = 2: dissolve)
                                │                   │
                                └──> [Active]  [Dissolved] ──> [Does Not Exist]
```

## Project File Schema (ZIP: `.enchufes`)

The exported project is a ZIP file with `.enchufes` extension
containing two entries:

### `project.json`

```json
{
  "version": "1.0.0",
  "lastModified": "2026-04-14T18:30:00Z",
  "floorPlan": {
    "filename": "floorplan.jpg",
    "width": 2400,
    "height": 1800
  },
  "elements": [
    {
      "id": "uuid-1",
      "type": "enchufe",
      "x": 150.5,
      "y": 300.2,
      "blockId": null
    },
    {
      "id": "uuid-2",
      "type": "interruptor",
      "x": 200.0,
      "y": 300.0,
      "blockId": "block-uuid-1"
    }
  ],
  "blocks": [
    {
      "id": "block-uuid-1",
      "elementIds": ["uuid-2", "uuid-3"],
      "x": 205.0,
      "y": 302.0
    }
  ]
}
```

### `floorplan.jpg`

The original JPG image, stored without re-compression.

## Undo/Redo Action Types

| Action             | Forward Data                    | Inverse Data                    |
|--------------------|---------------------------------|---------------------------------|
| PLACE_ELEMENT      | element to add                  | element id to remove            |
| MOVE_ELEMENT       | element id + new position       | element id + old position       |
| DELETE_ELEMENT      | element id                      | full element to restore         |
| CREATE_BLOCK       | block + updated elements        | block id + original elements    |
| ADD_TO_BLOCK       | block id + element id           | block id + element id (detach)  |
| DETACH_FROM_BLOCK  | block id + element id + new pos | block id + element id + old pos |
| DISSOLVE_BLOCK     | block id                        | block + elements to restore     |
| MOVE_BLOCK         | block id + new position + delta | block id + old position + delta |
