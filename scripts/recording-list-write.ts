// npm run voice:recordings: writes voice-recordings/README.md and the checklists.
import { recordingRows, writeAll } from './recording-list';

writeAll();
for (const l of ['af', 'en'] as const) console.log(`${l}: ${recordingRows(l).length} phrases`);
