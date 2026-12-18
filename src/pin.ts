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

// ----- the recovery code: the way back in when the PIN is forgotten -----

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I to mix up when written down

/** A new code like "K7QM-2XPD". */
export function newRecoveryCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const chars = [...bytes].map((b) => ALPHABET[b % ALPHABET.length]);
  return `${chars.slice(0, 4).join('')}-${chars.slice(4).join('')}`;
}

/** What was typed, without spaces or dashes and in capitals. */
export const cleanRecoveryCode = (text: string): string => text.toUpperCase().replace(/[^A-Z0-9]/g, '');

async function storeRecovery(code: string, show: boolean): Promise<void> {
  const salt = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');
  await saveSettings({ recoverySalt: salt, recoveryHash: await hash(cleanRecoveryCode(code), salt), recoveryShow: show ? code : undefined });
}

/** Makes sure a recovery code exists (older installs get one the first time the parents' area opens). Returns the code that is waiting to be written down, if any. */
export async function ensureRecovery(): Promise<string | null> {
  const s = await getSettings();
  if (!s.pinHash) return null;
  if (!s.recoveryHash) {
    const code = newRecoveryCode();
    await storeRecovery(code, true);
    return code;
  }
  return s.recoveryShow ?? null;
}

/** A fresh code replaces the old one (shown until it has been written down). */
export async function renewRecovery(): Promise<string> {
  const code = newRecoveryCode();
  await storeRecovery(code, true);
  return code;
}

/** The parent has written the code down: it is no longer kept in readable form. */
export async function acknowledgeRecovery(): Promise<void> {
  await saveSettings({ recoveryShow: undefined });
}

export async function checkRecovery(code: string): Promise<boolean> {
  const s = await getSettings();
  if (!s.recoveryHash || !s.recoverySalt) return false;
  return (await hash(cleanRecoveryCode(code), s.recoverySalt)) === s.recoveryHash;
}
