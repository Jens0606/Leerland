// Hands a text file to the parent. In the Android app the tablet's own "save as" screen opens (FileSavePlugin.java);
// in a browser the file is downloaded. If neither works the caller can offer to copy the text instead.
import { registerPlugin } from '@capacitor/core';
import { isApp } from './platform';

interface FileSavePlugin {
  save(o: { name: string; text: string }): Promise<{ saved: boolean }>;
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
  try {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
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
