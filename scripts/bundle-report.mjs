// Prints what is inside the biggest chunks (rendered size per source folder). Usage: node scripts/bundle-report.mjs [chunk-name-prefix]
import { build } from 'vite';
import { rmSync } from 'node:fs';
const out = '/tmp/perf-dist-report';
const rows = [];
const plugin = {
  name: 'report',
  generateBundle(_o, bundle) {
    for (const [file, ch] of Object.entries(bundle)) {
      if (ch.type !== 'chunk') continue;
      const by = {};
      for (const [id, m] of Object.entries(ch.modules)) {
        const rel = id.replace(process.cwd() + '/', '').replace(/^.*node_modules\//, 'node_modules/');
        const parts = rel.split('/');
        const key = parts[0] === 'node_modules' ? parts.slice(0, 2).join('/') : parts.slice(0, parts[0] === 'src' ? 3 : 1).join('/');
        by[key] = (by[key] ?? 0) + m.renderedLength;
      }
      rows.push({ file, size: ch.code.length, entry: ch.isEntry, by });
    }
  },
};
await build({ configFile: './vite.config.ts', logLevel: 'silent', build: { outDir: out, emptyOutDir: true }, plugins: [plugin] });
rows.sort((a, b) => b.size - a.size);
const want = process.argv[2];
for (const r of rows.slice(0, want ? 100 : 6)) {
  if (want && !r.file.includes(want)) continue;
  console.log(`\n${r.file}  ${(r.size / 1024).toFixed(0)} kB${r.entry ? ' (entry)' : ''}`);
  for (const [k, v] of Object.entries(r.by).sort((a, b) => b[1] - a[1]).slice(0, 25)) console.log(`   ${(v / 1024).toFixed(0).padStart(6)} kB  ${k}`);
}
rmSync(out, { recursive: true, force: true });
