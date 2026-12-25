// Hands a file to the parent: text (the backup), or bytes (their recordings). In the Android app the tablet's own "save as" screen opens (FileSavePlugin.java);
// in a browser the file is downloaded. If neither works the caller can offer to copy the text instead.
import { registerPlugin } from '@capacitor/core';
import { isApp } from './platform';

interface FileSavePlugin {
  save(o: { name: string; text: string }): Promise<{ saved: boolean }>;
  piece(o: { data: string; first: boolean }): Promise<void>;
  savePieces(o: { name: string; type: string }): Promise<{ saved: boolean }>;
}

const plugin = isApp ? registerPlugin<FileSavePlugin>('FileSave') : null;

export type SaveResult = 'saved' | 'cancelled' | 'failed';

export async function saveTextFile(name: string, text: string): Promise<SaveResult> {
  if (plugin) {
    try {
      return (await plugin.save({ name, text })).saved ? 'saved' : 'cancelled';
    } catch {
      return 'failed'; // an older build of the app without the plugin, or no "save as" screen on this tablet
    }
  }
  return download(name, new Blob([text], { type: 'application/json' }));
}

/** A file that is not text. The app gets it in pieces (see FileSavePlugin.java). */
export async function saveBytes(name: string, data: Uint8Array, type: string): Promise<SaveResult> {
  if (!plugin) return download(name, new Blob([data as Uint8Array<ArrayBuffer>], { type }));
  try {
    const PIECE = 96 * 1024; // (a multiple of 3, so that every piece is whole base64)
    for (let at = 0; at === 0 || at < data.length; at += PIECE) {
      let s = '';
      for (const b of data.subarray(at, at + PIECE)) s += String.fromCharCode(b);
      await plugin.piece({ data: btoa(s), first: at === 0 });
    }
    return (await plugin.savePieces({ name, type })).saved ? 'saved' : 'cancelled';
  } catch {
    return 'failed';
  }
}

function download(name: string, file: Blob): SaveResult {
  try {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.style.display = 'none';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    return 'saved';
  } catch {
    return 'failed';
  }
}

/** Copies text to the clipboard. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.append(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
