import type React from 'react';
import { useState } from 'react';
import { exportHighResImage } from '../../services/imageExportService';
import type { ElementType, Project } from '../../models/types';

interface ExportHighResImageButtonProps {
  stageRef: React.RefObject<any>;
  floorPlanWidth: number;
  floorPlanHeight: number;
  project?: Project;
  selectedTypes?: ReadonlySet<ElementType>;
  onError: (msg: string) => void;
}

export function ExportHighResImageButton({
  stageRef,
  floorPlanWidth,
  floorPlanHeight,
  project,
  selectedTypes,
  onError,
}: ExportHighResImageButtonProps) {
  const [busy, setBusy] = useState(false);

  async function handleExport() {
    setBusy(true);
    try {
      await exportHighResImage(
        stageRef,
        floorPlanWidth,
        floorPlanHeight,
        project,
        selectedTypes,
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error al exportar imagen HD.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      onClick={handleExport}
      disabled={busy}
      aria-label="Exportar imagen en alta resolución"
      title="Exportar el plano completo a su resolución original"
    >
      {busy ? 'Exportando…' : 'Exportar HD'}
    </button>
  );
}
