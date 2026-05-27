import JSZip from 'jszip';
import type {
  Project,
  ElectricalElement,
  Block,
  FloorPlan,
  ElementType,
} from '../models/types';
import { ELEMENT_TYPES } from '../models/types';

const SCHEMA_VERSION = '1.2.0';
const FLOORPLAN_FILENAME = 'floorplan.jpg';
const PROJECT_JSON_FILENAME = 'project.json';
const DOWNLOAD_FILENAME = 'proyecto.enchufes';

interface ProjectJsonSchema {
  version: string;
  lastModified: string;
  floorPlan: {
    filename: string;
    width: number;
    height: number;
  };
  elements: Array<{
    id: string;
    type: ElementType;
    x: number;
    y: number;
    blockId: string | null;
    length?: number;
    angle?: number;
  }>;
  blocks: Array<{
    id: string;
    elementIds: string[];
    pairs?: Array<{ id: string; elementIds: [string, string] }>;
    x: number;
    y: number;
  }>;
}

export async function exportProject(project: Project): Promise<void> {
  if (!project.floorPlan) {
    throw new Error('El proyecto no tiene un plano de planta cargado.');
  }

  const zip = new JSZip();

  const projectJson: ProjectJsonSchema = {
    version: SCHEMA_VERSION,
    lastModified: project.lastModified,
    floorPlan: {
      filename: FLOORPLAN_FILENAME,
      width: project.floorPlan.width,
      height: project.floorPlan.height,
    },
    elements: project.elements.map((el: ElectricalElement) => {
      const out: ProjectJsonSchema['elements'][number] = {
        id: el.id,
        type: el.type,
        x: el.x,
        y: el.y,
        blockId: el.blockId,
      };
      if (el.length !== undefined) out.length = el.length;
      if (el.angle !== undefined) out.angle = el.angle;
      return out;
    }),
    blocks: project.blocks.map((bl: Block) => ({
      id: bl.id,
      elementIds: bl.elementIds,
      pairs: bl.pairs,
      x: bl.x,
      y: bl.y,
    })),
  };

  zip.file(PROJECT_JSON_FILENAME, JSON.stringify(projectJson, null, 2));

  const dataUrl = project.floorPlan.dataUrl;
  const base64Data = dataUrl.substring(dataUrl.indexOf(',') + 1);
  zip.file(FLOORPLAN_FILENAME, base64Data, { base64: true });

  const blob = await zip.generateAsync({ type: 'blob' });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = DOWNLOAD_FILENAME;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export async function importProject(file: File): Promise<Project> {
  const arrayBuffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(arrayBuffer);

  const projectJsonFile = zip.file(PROJECT_JSON_FILENAME);
  if (!projectJsonFile) {
    throw new Error('Archivo inválido: no se encontró project.json.');
  }

  let projectData: ProjectJsonSchema;
  try {
    const jsonText = await projectJsonFile.async('string');
    projectData = JSON.parse(jsonText) as ProjectJsonSchema;
  } catch {
    throw new Error('Archivo inválido: no se pudo leer project.json.');
  }

  if (!projectData.version || !projectData.version.startsWith('1.')) {
    throw new Error(
      `Versión de archivo no compatible: "${projectData.version}". Se requiere versión 1.x.`,
    );
  }

  const floorplanFile = zip.file(FLOORPLAN_FILENAME);
  if (!floorplanFile) {
    throw new Error('Archivo inválido: no se encontró floorplan.jpg.');
  }

  const floorplanBase64 = await floorplanFile.async('base64');
  const dataUrl = `data:image/jpeg;base64,${floorplanBase64}`;

  for (const el of projectData.elements) {
    if (!(ELEMENT_TYPES as readonly string[]).includes(el.type)) {
      throw new Error(
        `Tipo de elemento desconocido: "${el.type}". El archivo puede estar dañado.`,
      );
    }
  }

  const elementIds = new Set(projectData.elements.map((el) => el.id));
  for (const block of projectData.blocks) {
    for (const elementId of block.elementIds) {
      if (!elementIds.has(elementId)) {
        throw new Error(
          `El bloque "${block.id}" referencia un elemento inexistente: "${elementId}".`,
        );
      }
    }
  }

  const floorPlan: FloorPlan = {
    width: projectData.floorPlan.width,
    height: projectData.floorPlan.height,
    fileSize: 0,
    dataUrl,
  };

  const blocks: Block[] = projectData.blocks.map((bl) => {
    const memberIds = new Set(bl.elementIds);
    const validPairs = (bl.pairs ?? []).filter(
      (p) =>
        Array.isArray(p.elementIds) &&
        p.elementIds.length === 2 &&
        memberIds.has(p.elementIds[0]) &&
        memberIds.has(p.elementIds[1]),
    );
    return {
      id: bl.id,
      elementIds: bl.elementIds,
      pairs: validPairs,
      x: bl.x,
      y: bl.y,
    };
  });

  // Remove orphaned elements: if an element references a block
  // that doesn't exist, it was created by a bug and should be discarded
  const validBlockIds = new Set(blocks.map((b) => b.id));
  const elements: ElectricalElement[] = projectData.elements
    .filter((el) => !el.blockId || validBlockIds.has(el.blockId))
    .map((el) => {
      const restored: ElectricalElement = {
        id: el.id,
        type: el.type as ElementType,
        x: el.x,
        y: el.y,
        blockId: el.blockId,
      };
      if (el.length !== undefined) restored.length = el.length;
      if (el.angle !== undefined) restored.angle = el.angle;
      return restored;
    });

  const restoredProject: Project = {
    floorPlan,
    elements,
    blocks,
    lastModified: projectData.lastModified,
  };

  return restoredProject;
}
