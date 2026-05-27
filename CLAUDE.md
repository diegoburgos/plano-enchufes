# enchufes Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-04-14

## Active Technologies

- TypeScript 5.x + React 19, Vite 6, Konva.js + react-konva, JSZip (002-electrical-plan-editor)

## Project Structure

```text
src/
├── components/       # React UI components (Canvas, Toolbar, Inventory, Export)
├── models/           # TypeScript types (Element, Block, Project)
├── services/         # Business logic (project export/import, undo, blocks)
├── hooks/            # Custom React hooks
├── context/          # React Context providers
├── icons/            # SVG icon components for element types
├── App.tsx
└── main.tsx
```

## Commands

npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # Lint code
npm run format       # Format code

## Code Style

TypeScript 5.x: Follow standard conventions

## Recent Changes

- 002-electrical-plan-editor: Added TypeScript 5.x + React 19, Vite 6, Konva.js + react-konva, JSZip

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
