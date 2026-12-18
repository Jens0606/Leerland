import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it } from 'vitest';
import { getSettings, resetDbForTests } from '../src/db';
import { acknowledgeRecovery, checkPin, checkRecovery, cleanRecoveryCode, ensureRecovery, newRecoveryCode, renewRecovery, setPin } from '../src/pin';

beforeEach(() => {
  globalThis.indexedDB = new IDBFactory();
  resetDbForTests();
});

describe('the recovery code for a forgotten PIN', () => {
  it('has the form XXXX-XXXX without look-alike characters', () => {
    for (let i = 0; i < 50; i++) expect(newRecoveryCode()).toMatch(/^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
  });

  it('is not made before a PIN exists, then is made once and shown until written down', async () => {
    expect(await ensureRecovery()).toBeNull();
    await setPin('1234');
    const code = await ensureRecovery();
    expect(code).toMatch(/^[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    expect(await ensureRecovery()).toBe(code);
    await acknowledgeRecovery();
    expect(await ensureRecovery()).toBeNull();
    const s = await getSettings();
    expect(s.recoveryShow).toBeUndefined();
    expect(JSON.stringify(s)).not.toContain(code!);
  });

  it('accepts the code however it is typed, and nothing else', async () => {
    await setPin('1234');
    const code = (await ensureRecovery())!;
    expect(await checkRecovery(code)).toBe(true);
    expect(await checkRecovery(code.toLowerCase())).toBe(true);
    expect(await checkRecovery(code.replace('-', ' '))).toBe(true);
    expect(await checkRecovery(code.replace('-', ''))).toBe(true);
    expect(await checkRecovery('AAAA-AAAA')).toBe(false);
    expect(await checkRecovery('')).toBe(false);
    expect(cleanRecoveryCode(' ab-cd 12 ')).toBe('ABCD12');
  });

  it('a new code replaces the old one, and a new PIN keeps the code', async () => {
    await setPin('1234');
    const first = (await ensureRecovery())!;
    await setPin('9999');
    expect(await checkRecovery(first)).toBe(true);
    expect(await checkPin('9999')).toBe(true);
    const second = await renewRecovery();
    expect(await checkRecovery(first)).toBe(false);
    expect(await checkRecovery(second)).toBe(true);
  });
});
