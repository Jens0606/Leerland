import { describe, expect, it } from 'vitest';
import { newerVersion, versionNumber } from '../src/ui/update';

describe('the notice of a newer version', () => {
  it('reads the number from a version and from a release tag', () => {
    expect(versionNumber('1.0.12 · 2026-12-05 · abc1234')).toBe(12);
    expect(versionNumber('app-v1.0.7')).toBe(7);
    expect(versionNumber('dev · 2026-12-05')).toBeNull();
    expect(versionNumber('')).toBeNull();
    expect(versionNumber(undefined)).toBeNull();
  });

  it('only speaks up when the published version is newer', () => {
    expect(newerVersion(5, { checkedAt: 1, latest: 6 })).toBe(6);
    expect(newerVersion(6, { checkedAt: 1, latest: 6 })).toBeNull();
    expect(newerVersion(7, { checkedAt: 1, latest: 6 })).toBeNull();
    expect(newerVersion(null, { checkedAt: 1, latest: 6 })).toBeNull();
    expect(newerVersion(5, null)).toBeNull();
  });
});
