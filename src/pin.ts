// The parent PIN. It keeps children out of the parents' area; it is not meant
// to protect secrets, so it is stored as a salted hash on the device.
import { getSettings, saveSettings } from './db';

async function hash(pin: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${pin}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function isValidPin(pin: string): boolean {
  return /^\d{4}$/.test(pin);
}

export async function hasPin(): Promise<boolean> {
  return Boolean((await getSettings()).pinHash);
}

export async function setPin(pin: string): Promise<void> {
  if (!isValidPin(pin)) throw new Error('A PIN is four digits');
  const salt = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');
  await saveSettings({ pinSalt: salt, pinHash: await hash(pin, salt) });
}

export async function checkPin(pin: string): Promise<boolean> {
  const s = await getSettings();
  if (!s.pinHash || !s.pinSalt) return false;
  return (await hash(pin, s.pinSalt)) === s.pinHash;
}

/** After three wrong tries the pad pauses, longer each time, so that guessing all 10 000 is no fun. */
export function waitAfterWrongTries(wrongTries: number): number {
  if (wrongTries < 3) return 0;
  return Math.min(300, 15 * 2 ** (wrongTries - 3));
}
