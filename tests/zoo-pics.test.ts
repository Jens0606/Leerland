import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CAT_ICON } from '../src/zoo/catalogue';
import { ANIMAL_KINDS, kindOf } from '../src/zoo/book';
import { DAILY_TASKS } from '../src/zoo/dailyzoo';
import { SPECIES } from '../src/zoo/species';

const noto = JSON.parse(readFileSync(join('node_modules', '@iconify-json', 'noto', 'icons.json'), 'utf8')) as { icons: Record<string, unknown>; aliases?: Record<string, unknown> };
const has = (name: string) => existsSync(join('src', 'pics', `${name}.svg`)) || name in noto.icons || name in (noto.aliases ?? {});

describe('the pictures of the zoo', () => {
  it('every picture that the zoo names exists', () => {
    let n = 0;
    for (const f of readdirSync(join('src', 'zoo')).filter((x) => x.endsWith('.ts'))) {
      const src = readFileSync(join('src', 'zoo', f), 'utf8');
      const names = [...src.matchAll(/\bpic\('([a-z0-9-]+)'/g), ...src.matchAll(/\bpic: '([a-z0-9-]+)'/g), ...src.matchAll(/'(zoo-(?:fence|path|pen|ground|habitat|toy|undo|redo|move|feed|sell|level|land|sign|keeper|plans|lonely|space|shelter))'/g)];
      for (const m of names) { n++; expect(has(m[1]), `${f}: ${m[1]}`).toBe(true); }
    }
    expect(n).toBeGreaterThan(150);
    for (const [cat, name] of Object.entries(CAT_ICON)) expect(has(name), cat).toBe(true);
    for (const d of DAILY_TASKS) expect(has(d.icon), d.id).toBe(true);
  });
  it('no two parts of the build menu share a picture', () => {
    expect(new Set(Object.values(CAT_ICON)).size).toBe(Object.values(CAT_ICON).length);
  });
  it('every animal has one kind for the filters, and each kind has animals', () => {
    for (const k of ANIMAL_KINDS) expect(SPECIES.filter((s) => kindOf(s) === k).length, k).toBeGreaterThan(9);
    expect(kindOf(SPECIES.find((s) => s.id === 'emperor-penguin')!)).toBe('birds');
    expect(kindOf(SPECIES.find((s) => s.id === 'gharial')!)).toBe('reptiles');
    expect(kindOf(SPECIES.find((s) => s.id === 'african-lion')!)).toBe('mammals');
  });
});
