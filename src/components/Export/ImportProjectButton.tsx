import { useRef } from 'react';
import { importProject } from '../../services/projectService';
import type { Project } from '../../models/types';

interface ImportProjectButtonProps {
  onImport: (project: Project) => void;
  onError: (msg: string) => void;
}

export function ImportProjectButton({ onImport, onError }: ImportProjectButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleClick() {
    inputRef.current?.click();
  }

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const project = await importProject(file);
      onImport(project);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error al importar proyecto.');
    }

    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".enchufes"
        onChange={handleChange}
        style={{ display: 'none' }}
        aria-label="Importar proyecto"
      />
      <button onClick={handleClick} aria-label="Importar proyecto">
        Importar proyecto
      </button>
    </>
  );
}
