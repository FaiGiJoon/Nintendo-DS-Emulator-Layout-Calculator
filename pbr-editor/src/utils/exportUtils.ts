import type { SaveFile } from './saveStructures';
import { writeSaveFile } from './saveParser';

export function exportSaveFile(save: SaveFile): Blob {
  let buffer: ArrayBuffer;

  if (save.gameType === 'PBR') {
    buffer = writeSaveFile(save);
  } else {
    buffer = save.rawBuffer;
  }

  return new Blob([buffer], { type: 'application/octet-stream' });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
