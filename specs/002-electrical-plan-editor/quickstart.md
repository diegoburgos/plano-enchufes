# Quickstart: Electrical Plan Editor

## Prerequisites

- Node.js 20+ (LTS)
- npm 10+ (bundled with Node.js)

## Setup

```bash
# Clone and enter the project
cd enchufes

# Install dependencies
npm install

# Start development server
npm run dev
```

The application opens at `http://localhost:5173`.

## Development Commands

```bash
# Start dev server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint and format code
npm run lint
npm run format
```

## Verify It Works

1. Open `http://localhost:5173` in a modern browser.
2. Click "Subir plano" (Upload plan) and select a JPG image.
3. The floor plan should display on the canvas.
4. Use scroll wheel to zoom, click-drag to pan.
5. Select "Enchufe" from the toolbar and click on the plan.
6. An enchufe icon should appear at the clicked position.
7. Click the element to select it, then press Delete to remove.
8. Verify Ctrl+Z undoes the deletion.

## Key Workflows

### Place Elements

1. Upload a JPG floor plan.
2. Select an element type from the toolbar (6 types).
3. Click on the plan to place the element.
4. Repeat for all needed elements.

### Create Blocks

1. Place an element on the plan.
2. Place another element on top of or very near the first.
3. They automatically group into a block (1x2 grid).
4. Add up to 2 more elements to the block (2x2 grid max).
5. Hold Alt while clicking to place nearby without grouping.

### View Inventory

1. Click the inventory panel toggle.
2. View counts per element type.
3. Counts update in real time as you add/remove elements.

### Export/Import Project

1. Click "Exportar proyecto" to download a `.enchufes` file.
2. Close and reopen the app.
3. Click "Importar proyecto" and select the `.enchufes` file.
4. All elements and blocks are restored.

### Export Annotated Image

1. Click "Exportar imagen" to download a PNG/JPG.
2. The image includes the floor plan, all elements, blocks,
   and a legend mapping icons to element names.

## Project Structure

```text
src/
├── components/
│   ├── Canvas/           # Konva canvas, floor plan, element rendering
│   ├── Toolbar/          # Element type selector toolbar
│   ├── Inventory/        # Element count summary panel
│   └── common/           # Context menu, buttons, dialogs
├── models/               # TypeScript types (Element, Block, Project)
├── services/
│   ├── projectService.ts # Export/import (.enchufes ZIP files)
│   ├── imageExport.ts    # Annotated image export with legend
│   ├── undoRedo.ts       # Command pattern undo/redo stack
│   └── blockService.ts   # Auto-grouping proximity logic
├── hooks/                # Custom React hooks (useProject, useUndo)
├── icons/                # SVG icon components for element types
├── context/              # React Context providers (ProjectContext)
├── App.tsx               # Root component with layout
├── main.tsx              # Entry point
└── App.module.css        # Root styles

public/
└── index.html
```

## Technology Stack

| Concern          | Choice                        |
|------------------|-------------------------------|
| Language         | TypeScript 5.x                |
| Framework        | React 19 + Vite 6             |
| Canvas           | Konva.js + react-konva        |
| Project files    | JSZip (ZIP-based .enchufes)   |
| State management | React Context + useReducer    |
| Styling          | CSS Modules                   |
| Linting          | ESLint + Prettier             |
| Testing          | Manual browser testing only   |
