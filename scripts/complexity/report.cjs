// Turns build/complexity.json (from measure.cjs) into src/draw/complexity.ts and docs/colouring-complexity.md.
//   node scripts/complexity/measure.cjs && node scripts/complexity/report.cjs
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '../..');
const d = JSON.parse(fs.readFileSync(path.join(root, 'build/complexity.json'), 'utf8'));
const MIN = 120;
const arts = Object.entries(d.arts).sort((a, b) => b[1].regions - a[1].regions);
const pics = Object.entries(d.pics).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
const lessons = Object.entries(d.lessons).sort((a, b) => b[1].regions - a[1].regions);

const ts = `// How many closed areas (colourable shapes) each detailed picture has, as the colouring page finds them
// (measured by scripts/complexity/measure.cjs at 1024 px; see docs/colouring-complexity.md).
// Only pictures with at least COLOURING_MIN_REGIONS areas are offered to colour in.
export const COLOURING_MIN_REGIONS = ${MIN};

export const REGIONS: Record<string, number> = {
${arts.map(([k, v]) => `  '${k}': ${v.regions},`).join('\n')}
};
`;
fs.writeFileSync(path.join(root, 'src/draw/complexity.ts'), ts);

const row = (k, v) => `| ${k} | ${v.theme} | ${v.regions} | ${v.regions >= MIN ? 'yes' : 'no'} |`;
const offered = arts.filter(([, v]) => v.regions >= MIN);
const hidden = arts.filter(([, v]) => v.regions < MIN);
const hist = (vals) => {
  const edges = [0, 10, 20, 40, 60, 80, 100, 120, 160, 240, 400, 1e9];
  return edges.slice(0, -1).map((e, i) => `${e}–${edges[i + 1] === 1e9 ? '…' : edges[i + 1] - 1}: ${vals.filter((v) => v >= e && v < edges[i + 1]).length}`).join(' · ');
};
const md = `# How complex is each colouring picture?

Children only get pictures to colour in that are *complex*: many separate closed areas to colour, like a
detailed colouring-book page (a whale with waves, seaweed and shells), not a plain icon. This is for every
grade, Grade 1 included.

## How it is measured

\`scripts/complexity/measure.cjs\` renders every picture the way the colouring page does, and counts the
areas the page finds with \`src/draw/regions.ts\` (the same code that makes a tap fill an area):

* **detailed pictures** (\`src/draw/art/*\`, drawn by code): rendered at 1024 px, areas found with \`labelLineArt\`
  (every closed shape is one area; the background counts as one too);
* **picture-set icons** (the ${pics.length} Noto emoji pictures that used to fill the simple colouring groups): rendered at 480 px
  and split with \`findRegions\`, exactly as the old colouring page did;
* **learn-to-draw lessons, levels 1–3** (${lessons.length}): measured as if they were colouring pages, for comparison only.

Run \`node scripts/complexity/measure.cjs && node scripts/complexity/report.cjs\` again after adding or changing a picture:
it rewrites \`src/draw/complexity.ts\` (the numbers the app uses) and this file.

## The threshold: ${MIN} areas

* The most complex icon of the picture set has ${pics[0][1]} areas ("${pics[0][0]}"); only ${pics.filter(([, c]) => c >= 100).length} icons reach 100, and ${pics.filter(([, c]) => c >= MIN).length} reach ${MIN}. The typical icon has ${pics[Math.floor(pics.length / 2)][1]}.
* The simple lessons (levels 1–3) have at most ${lessons[0][1].regions} areas.
* The detailed pictures run from ${arts[arts.length - 1][1].regions} to ${arts[0][1].regions} areas. The reference screenshot the parent sent (a whale with waves, fish, seaweed and shells) scores about 185 with the same counter (a one-off measurement of a JPEG, so approximate).
* ${MIN} lies above every icon and below the reference, so every offered page is at least about two thirds as busy as the reference page; below it a page is a drawing of one thing
  with a few shapes (a plain dolphin, a lion's silhouette with a mane), above it there is a scene or an ornamented animal.

Result: **${offered.length} of ${arts.length} detailed pictures are offered** (${hidden.length} are hidden from colouring), **0 of ${pics.length} icons**
and none of the simple lessons. The test \`tests/colouring-complexity.test.ts\` keeps this true.

Distribution of areas — detailed pictures: ${hist(arts.map(([, v]) => v.regions))}

Distribution — icons: ${hist(pics.map(([, c]) => c))}

Distribution — simple lessons (levels 1–3): ${hist(lessons.map(([, v]) => v.regions))}

## Detailed pictures (${arts.length}), most complex first

| picture | theme | areas | offered for colouring |
| --- | --- | ---: | --- |
${arts.map(([k, v]) => row(k, v)).join('\n')}

## Simple lessons, levels 1–3 (learn to draw only; never colouring pages)

${lessons.map(([k, v]) => `${k} (${v.regions})`).join(', ')}

## Picture-set icons (${pics.length}; none offered), most complex first

${pics.map(([k, c]) => `${k} (${c})`).join(', ')}
`;
fs.writeFileSync(path.join(root, 'docs/colouring-complexity.md'), md);
console.log('offered', offered.length, 'hidden', hidden.length);
