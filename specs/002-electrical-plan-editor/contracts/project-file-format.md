# Contract: Project File Format (.enchufes)

**Version**: 1.0.0

## Overview

The project file is a ZIP archive with the `.enchufes` extension.
It contains exactly two entries: `project.json` (metadata) and
`floorplan.jpg` (the original floor plan image).

## File Structure

```text
project.enchufes (ZIP)
├── project.json       # Project metadata and element data
└── floorplan.jpg      # Original floor plan image (uncompressed)
```

## project.json Schema

```json
{
  "version": "1.0.0",
  "lastModified": "<ISO 8601 datetime>",
  "floorPlan": {
    "filename": "floorplan.jpg",
    "width": "<number: image width in pixels>",
    "height": "<number: image height in pixels>"
  },
  "elements": [
    {
      "id": "<string: UUID v4>",
      "type": "<ElementType enum value>",
      "x": "<number: X position in floor plan coords>",
      "y": "<number: Y position in floor plan coords>",
      "blockId": "<string: Block UUID | null>"
    }
  ],
  "blocks": [
    {
      "id": "<string: UUID v4>",
      "elementIds": ["<string: element UUID>"],
      "x": "<number: block center X>",
      "y": "<number: block center Y>"
    }
  ]
}
```

## Validation Rules

### On Export
- `version` MUST be "1.0.0"
- `lastModified` MUST be a valid ISO 8601 datetime
- `floorPlan.filename` MUST be "floorplan.jpg"
- `floorPlan.width` and `floorPlan.height` MUST be positive integers
- Each element MUST have a unique `id`
- Each element's `type` MUST be a valid ElementType value
- Each element's `x` and `y` MUST be within floor plan bounds
- Each block MUST have 2-4 `elementIds`
- All `blockId` references MUST point to existing blocks
- All `elementIds` references MUST point to existing elements
- The ZIP MUST contain `floorplan.jpg` as a binary entry

### On Import
- The file MUST be a valid ZIP archive
- The ZIP MUST contain both `project.json` and `floorplan.jpg`
- `project.json` MUST parse as valid JSON matching the schema
- All validation rules from Export apply to the parsed data
- `floorplan.jpg` MUST be a valid JPEG image
- If any validation fails, display an error and do not alter
  the current workspace

## ElementType Values

```text
enchufe
interruptor
interruptor_conmutado
interruptor_persianas
toma_ethernet
toma_television
```

## Versioning

The `version` field enables future format migrations. If a future
version changes the schema:
- MAJOR bump: breaking changes requiring migration
- MINOR bump: new optional fields (backward compatible)
- PATCH bump: documentation/clarification only

Import MUST reject files with an unrecognized MAJOR version and
warn (but accept) files with a higher MINOR version.
