import { exportProject } from '../../services/projectService';
import type { Project } from '../../models/types';

interface ExportProjectButtonProps {
  project: Project;
  onError: (msg: string) => void;
}

export function ExportProjectButton({ project, onError }: ExportProjectButtonProps) {
  async function handleExport() {
    try {
      await exportProject(project);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error al exportar proyecto.');
    }
  }

  return (
    <button onClick={handleExport} aria-label="Exportar proyecto">
      Exportar proyecto
    </button>
  );
}
