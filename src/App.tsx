import { useState, useCallback, useEffect, useRef } from 'react';
import { ProjectProvider } from './context/ProjectContext';
import { useProject } from './hooks/useProject';
import { useBeforeUnload } from './hooks/useBeforeUnload';
import { UploadButton } from './components/common/UploadButton';
import { ErrorMessage } from './components/common/ErrorMessage';
import { ConfirmDialog } from './components/common/ConfirmDialog';
import { Toolbar } from './components/Toolbar/Toolbar';
import { InventoryPanel } from './components/Inventory/InventoryPanel';
import { FloorPlanCanvas } from './components/Canvas/FloorPlanCanvas';
import { ExportProjectButton } from './components/Export/ExportProjectButton';
import { ImportProjectButton } from './components/Export/ImportProjectButton';
import { ExportHighResImageButton } from './components/Export/ExportHighResImageButton';
import { ExportFilterPanel } from './components/Export/ExportFilterPanel';
import { ShoppingListPanel } from './components/Export/ShoppingListPanel';
import {
  ELEMENT_TYPES,
  type ElementType,
  type SelectedTool,
  type Selection,
  type Project,
} from './models/types';
import styles from './App.module.css';

function AppContent() {
  const { project, setFloorPlan, dispatch } = useProject();
  const [selectedTool, setSelectedTool] = useState<SelectedTool>(null);
  const [selection, setSelection] = useState<Selection | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showInventory, setShowInventory] = useState(true);
  const [confirmAction, setConfirmAction] = useState<(() => void) | null>(null);
  const [showShoppingList, setShowShoppingList] = useState(false);
  const [exportTypes, setExportTypes] = useState<ReadonlySet<ElementType>>(
    () => new Set(ELEMENT_TYPES),
  );
  const stageRef = useRef<any>(null);

  const hasUnsavedChanges = project.elements.length > 0;
  useBeforeUnload(hasUnsavedChanges);

  const handleUpload = useCallback(
    (dataUrl: string, width: number, height: number, fileSize: number) => {
      if (hasUnsavedChanges) {
        setConfirmAction(() => () => {
          setFloorPlan({ dataUrl, width, height, fileSize });
          setSelectedTool(null);
          setSelection(null);
        });
      } else {
        setFloorPlan({ dataUrl, width, height, fileSize });
        setSelectedTool(null);
        setSelection(null);
      }
    },
    [setFloorPlan, hasUnsavedChanges],
  );

  const handleImport = useCallback(
    (imported: Project) => {
      if (hasUnsavedChanges) {
        setConfirmAction(() => () => {
          dispatch({ type: 'RESTORE_STATE', project: imported });
          setSelectedTool(null);
          setSelection(null);
        });
      } else {
        dispatch({ type: 'RESTORE_STATE', project: imported });
        setSelectedTool(null);
        setSelection(null);
      }
    },
    [dispatch, hasUnsavedChanges],
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedTool(null);
        setSelection(null);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={styles.layout}>
      {error && (
        <ErrorMessage message={error} onDismiss={() => setError(null)} />
      )}
      {confirmAction && (
        <ConfirmDialog
          message="Tienes cambios sin guardar. ¿Quieres continuar? Los cambios actuales se perderán."
          onConfirm={() => {
            confirmAction();
            setConfirmAction(null);
          }}
          onCancel={() => setConfirmAction(null)}
        />
      )}
      {showShoppingList && (
        <ShoppingListPanel
          project={project}
          onClose={() => setShowShoppingList(false)}
        />
      )}
      <header className={styles.header}>
        <h1 className={styles.title}>Enchufes</h1>
        <nav className={styles.actions}>
          <UploadButton onUpload={handleUpload} onError={setError} />
          {project.floorPlan && (
            <>
              <ExportProjectButton project={project} onError={setError} />
              <ExportHighResImageButton
                stageRef={stageRef}
                floorPlanWidth={project.floorPlan.width}
                floorPlanHeight={project.floorPlan.height}
                project={project}
                selectedTypes={exportTypes}
                onError={setError}
              />
              <button onClick={() => setShowShoppingList(true)}>
                Lista de compra
              </button>
            </>
          )}
          <ImportProjectButton onImport={handleImport} onError={setError} />
        </nav>
      </header>
      <aside className={styles.sidebar}>
        <Toolbar selectedTool={selectedTool} onSelectTool={setSelectedTool} />
        {showInventory && <InventoryPanel elements={project.elements} />}
        <button
          className={styles.inventoryToggle}
          onClick={() => setShowInventory((v) => !v)}
        >
          {showInventory ? 'Ocultar inventario' : 'Mostrar inventario'}
        </button>
        <ExportFilterPanel
          selectedTypes={exportTypes}
          onChange={setExportTypes}
        />
      </aside>
      <main className={styles.canvas}>
        {project.floorPlan ? (
          <FloorPlanCanvas
            selectedTool={selectedTool}
            onToolUsed={() => {}}
            selection={selection}
            onSelectionChange={setSelection}
            stageRef={stageRef}
          />
        ) : (
          <p className={styles.placeholder}>
            Sube un plano JPG para comenzar
          </p>
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <ProjectProvider>
      <AppContent />
    </ProjectProvider>
  );
}

export default App;
